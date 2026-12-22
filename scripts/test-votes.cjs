// 별도 빌드 없이 서버 TypeScript 모듈을 로드한다.
const fs = require('node:fs');
const ts = require('typescript');
const assert = require('node:assert/strict');
const { test } = require('node:test');
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, filename);
};
const axios = require('axios');
const { crawlBstage } = require('../lib/crawlers/bstage.ts');
const { parseKstHour, parseKstSlot, voteSlotStart } = require('../lib/votes.ts');
const votes = require('../api/votes.ts').default;
const crawl = require('../api/crawl-votes.ts').default;
const redisModule = require('redis');
const { POLL_IDS } = require('../lib/votes.ts');
const metadata = {
  title: '투표', progressStatus: 'IN_PROGRESS', aggregating: false,
  pollStartAt: '2026-12-11T01:00:00Z', pollEndAt: '2026-12-20T15:00:00Z',
};
const candidate = (id, count = 0) => ({ id, title: id, rank: count ? 1 : -1, pollCount: count, voteStopped: false });
const page = (content, hasNext = false, totalCount = content.length) => ({
  totalCount, totalPollCount: 10, candidates: { content, hasNext },
});
function response() {
  return { code: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } };
}

test('KST 시간 변환 및 잘못된 날짜 거절', () => {
  assert.equal(parseKstHour('2026-12-14T00'), Date.parse('2026-12-13T15:00:00Z') / 1000);
  assert.equal(parseKstHour('2026-12-14T01') - parseKstHour('2026-12-14T00'), 3600);
  for (const input of ['2026-02-30T00', '2026-12-14T24', '2026-12-14T01:00', '']) {
    assert.throws(() => parseKstHour(input));
  }
});

test('후보 전체 페이지 수집, 0표와 원본 순위 보존', async () => {
  const original = axios.get;
  const originalNow = Date.now;
  Date.now = () => Date.parse('2026-12-19T15:45:12+09:00');
  const requests = [];
  const replies = [metadata, page([candidate('a', 10)], true, 2), page([candidate('b')], false, 2)];
  axios.get = async (url, options) => { requests.push({ url, options }); return { data: replies.shift() }; };
  try {
    const result = await crawlBstage('poll');
    assert.equal(result.candidates.length, 2);
    assert.equal(result.candidates[1].pollCount, 0);
    assert.equal(result.candidates[1].rank, -1);
    assert.equal(requests[2].options.params.cursor, 'a');
    assert.equal(Date.parse(result.updated_at), result.collected_at_ms);
    assert.equal(result.hour, parseKstSlot('2026-12-19T15:40'));
  } finally { axios.get = original; Date.now = originalNow; }
});

test('10분마다 다른 저장 구간이며 구간 내 재시도는 같은 점수를 사용한다', () => {
  const start = Date.parse('2026-12-19T23:00:00+09:00');
  assert.equal(voteSlotStart(start + 599999), start / 1000);
  assert.equal(voteSlotStart(start + 600000), start / 1000 + 600);
  assert.equal(voteSlotStart(start + 3599999), start / 1000 + 3000);
  assert.equal(voteSlotStart(start + 3600000), parseKstSlot('2026-12-20T00:00'));
  assert.equal(parseKstSlot('2026-12-19T23'), parseKstSlot('2026-12-19T23:00'));
  for (const minute of ['00', '10', '20', '30', '40', '50']) {
    const slot = parseKstSlot(`2026-12-19T23:${minute}`);
    assert.equal(slot, start / 1000 + Number(minute) * 60);
    assert.equal(voteSlotStart(slot * 1000 + 599999), slot);
  }
  for (const value of ['2026-12-19T23:15', '2026-02-30T23:30', '2026-12-19T24:00']) {
    assert.throws(() => parseKstSlot(value));
  }
});

test('비공개·누락·중복·불완전 후보와 HTML 응답은 저장용 결과를 만들지 않는다', async () => {
  const original = axios.get;
  const missing = candidate('a'); delete missing.pollCount;
  const cases = [
    '<html>error</html>',
    { ...page([candidate('a')]), exposePollCount: false },
    page([missing]), page([candidate('a'), candidate('a')]),
    page([candidate('a')], false, 2), page([], true, 2),
  ];
  try {
    for (const bad of cases) {
      const replies = [metadata, bad];
      axios.get = async () => ({ data: replies.shift() });
      await assert.rejects(crawlBstage('poll'));
    }
  } finally { axios.get = original; }
});

test('조회 API 잘못된 쿼리는 Redis 연결 전에 400 반환', async () => {
  const pollId = '6b1ac171e1a68d9c7d289832';
  for (const query of [ {}, { pollId: 'unknown' }, { pollId, at: '' },
    { pollId, at: '2026-12-14T00', from: '2026-12-14T00' },
    { pollId, to: '2026-12-14T00' }, { pollId, from: '2026-12-14T02', to: '2026-12-14T01' },
    { pollId, at: ['2026-12-14T00'] } ]) {
    const res = response();
    await votes({ method: 'GET', query }, res);
    assert.equal(res.code, 400);
  }
});

test('크론 인증 및 HTTP 메서드 검사', async () => {
  const original = process.env.CRON_SECRET;
  process.env.CRON_SECRET = 'test-only';
  try {
    const res = response();
    await crawl({ method: 'GET', headers: {} }, res);
    assert.equal(res.code, 401);
    for (const handler of [crawl, votes]) {
      const rejected = response();
      await handler({ method: 'POST' }, rejected);
      assert.equal(rejected.code, 405);
    }
  } finally {
    if (original === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = original;
  }
});

test('일부 투표 실패 시 성공한 투표만 저장하고 연결 해제', async () => {
  const originalGet = axios.get;
  const originalCreate = redisModule.createClient;
  const originalUrl = process.env.REDIS_URL;
  const originalError = console.error;
  const writes = [];
  let destroyed = false;
  process.env.REDIS_URL = 'redis://test.invalid';
  console.error = () => {};
  redisModule.createClient = () => ({
    isOpen: true, on() {}, async connect() {}, destroy() { destroyed = true; },
    async eval(script, options) { writes.push(options); return 1; },
  });
  axios.get = async url => {
    if (url.includes(POLL_IDS[1])) throw new Error('upstream unavailable');
    return { data: url.endsWith('/candidates') ? page([candidate('a', 10)]) : metadata };
  };
  try {
    const res = response();
    await crawl({ method: 'GET', headers: { authorization: `Bearer ${process.env.CRON_SECRET}` } }, res);
    assert.equal(res.code, 500);
    assert.equal(writes.length, 3);
    assert.equal(res.body.polls[1].ok, false);
    assert.equal(destroyed, true);
    for (const write of writes) {
      const snapshot = JSON.parse(write.arguments[0]);
      assert.equal(write.keys[0], `votes:bstage:${snapshot.poll_id}:latest`);
      assert.equal(Number(write.arguments[1]), snapshot.hour);
      assert.equal(snapshot.hour - Number(write.arguments[3]), 30 * 86400);
    }
  } finally {
    axios.get = originalGet; redisModule.createClient = originalCreate; console.error = originalError;
    if (originalUrl === undefined) delete process.env.REDIS_URL;
    else process.env.REDIS_URL = originalUrl;
  }
});

test('시간별 조회의 상한은 다음 시간 시작을 제외하고 연결 해제', async () => {
  const originalCreate = redisModule.createClient;
  const originalUrl = process.env.REDIS_URL;
  process.env.REDIS_URL = 'redis://test.invalid';
  let destroyed = 0;
  const ranges = [];
  redisModule.createClient = () => ({
    isOpen: true, on() {}, async connect() {}, destroy() { destroyed++; },
    async zRangeByScore(...args) { ranges.push(args); return ['{"candidates":[]}']; },
  });
  try {
    const res = response();
    await votes({ method: 'GET', query: { pollId: POLL_IDS[0], at: '2026-12-14T15' } }, res);
    assert.equal(res.code, 200);
    assert.deepEqual(res.body, { candidates: [] });
    assert.equal(ranges[0][1], parseKstHour('2026-12-14T15'));
    assert.equal(ranges[0][2], `(${parseKstHour('2026-12-14T16')}`);
    const rangeRes = response();
    await votes({ method: 'GET', query: {
      pollId: POLL_IDS[0], from: '2026-12-14T09', to: '2026-12-14T15',
    } }, rangeRes);
    assert.equal(rangeRes.body.count, 1);
    assert.equal(ranges[1][2], ranges[0][2]);
    const halfHour = response();
    await votes({ method: 'GET', query: { pollId: POLL_IDS[0], at: '2026-12-14T15:30' } }, halfHour);
    assert.equal(halfHour.code, 200);
    assert.equal(ranges[2][1], parseKstSlot('2026-12-14T15:30'));
    assert.equal(ranges[2][2], `(${parseKstSlot('2026-12-14T15:40')}`);
    const halfRange = response();
    await votes({ method: 'GET', query: {
      pollId: POLL_IDS[0], from: '2026-12-14T15:00', to: '2026-12-14T15:00',
    } }, halfRange);
    assert.equal(halfRange.code, 200);
    assert.equal(ranges[3][2], `(${parseKstSlot('2026-12-14T15:10')}`);
    assert.equal(destroyed, 4);
  } finally {
    redisModule.createClient = originalCreate;
    if (originalUrl === undefined) delete process.env.REDIS_URL;
    else process.env.REDIS_URL = originalUrl;
  }
});

test('관리자 이력은 비밀번호 검증 후 반환하고 공유 캐시에 저장하지 않는다', async () => {
  const originalCreate = redisModule.createClient;
  const originalUrl = process.env.REDIS_URL;
  const originalPassword = process.env.ADMIN_PASSWORD;
  process.env.REDIS_URL = 'redis://test.invalid';
  process.env.ADMIN_PASSWORD = 'test-admin';
  let connected = false;
  let destroyed = false;
  redisModule.createClient = () => ({
    isOpen: true, on() {}, async connect() { connected = true; }, destroy() { destroyed = true; },
    async zRange(key, start, end) {
      assert.equal(key, `votes:bstage:${POLL_IDS[0]}:history`);
      assert.equal(start, 0); assert.equal(end, -1);
      return ['{"hour":3600,"candidates":[]}'];
    },
  });
  try {
    const query = { admin: '1', pollId: POLL_IDS[0] };
    const rejected = response();
    await votes({ method: 'GET', query, headers: {} }, rejected);
    assert.equal(rejected.code, 401);
    assert.equal(connected, false);
    const accepted = response();
    await votes({ method: 'GET', query, headers: { 'x-admin-password': 'test-admin' } }, accepted);
    assert.equal(accepted.code, 200);
    assert.equal(accepted.body.snapshots[0].hour, 3600);
    assert.equal(accepted.headers['Cache-Control'], 'private, no-store');
    assert.equal(destroyed, true);
  } finally {
    redisModule.createClient = originalCreate;
    if (originalUrl === undefined) delete process.env.REDIS_URL;
    else process.env.REDIS_URL = originalUrl;
    if (originalPassword === undefined) delete process.env.ADMIN_PASSWORD;
    else process.env.ADMIN_PASSWORD = originalPassword;
  }
});

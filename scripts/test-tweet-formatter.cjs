const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, filename);
};
const { formatChartInTweet } = require('../lib/tweet-formatter.ts');

const video = { id: 'X5HTcDocEEE', title: "김성규 'Break The Silence' Official Video", viewCount: 125000 };
const chart = rank => ({
  chart_name: '멜론 HOT 100(30일)',
  artist_ranks: [{ artist: '김성규', title: 'Break The Silence', rank }],
});
const current = {
  updated_at: '2026-12-18 00:05',
  charts: [chart(35), { chart_name: '벅스', artist_ranks: [] }],
  youtube: [video],
};
const previous = {
  updated_at: '2026-12-17 23:05',
  charts: [chart(38)],
  youtube: [{ ...video, viewCount: 123000 }],
};

test('차트인한 순위 아래에 MV 조회수와 직전 집계 대비 증가량을 한 번 표시한다', () => {
  assert.equal(formatChartInTweet(current, previous), [
    '2026.12.18 0시',
    '김성규 #BreakTheSilence 음원 차트 순위',
    '',
    '멜론 HOT 100(30일) 35위 (🔺3)',
    '',
    'MV 125,000회 (🔺2,000)',
    '',
    '#김성규 #KIMSUNGKYU #BreakTheSilence',
  ].join('\n'));
});

test('첫 집계, 영상 교체, 조회수 유지·감소 시에는 누적 조회수만 표시한다', () => {
  for (const prior of [
    null, { ...previous, youtube: [] },
    { ...previous, youtube: [{ ...previous.youtube[0], id: 'other' }] },
    { ...previous, youtube: [video] },
    { ...previous, youtube: [{ ...video, viewCount: 125001 }] },
  ]) {
    assert.match(formatChartInTweet(current, prior), /^MV 125,000회$/m);
  }
});

test('조회수를 수집하지 못해도 차트 순위는 표시한다', () => {
  const text = formatChartInTweet({ ...current, youtube: [] }, previous);
  assert.match(text, /35위/);
  assert.doesNotMatch(text, /MV/);
});

test('타이틀곡이 차트에 없으면 조회수가 있어도 트윗하지 않는다', () => {
  const charts = [{ chart_name: '벅스', artist_ranks: [{ artist: '김성규', title: 'Over It', rank: 10 }] }];
  assert.equal(formatChartInTweet({ ...current, charts }, previous), null);
});

export const POLL_IDS = [
  '6b1ac171e1a68d9c7d289832',
  '6b18b1c2a1048d38fcf562f5',
  '6b18b22ea1048d38fcf5630a',
  '6b1ac322e1a68d9c7d28984b',
] as const;

export const RETENTION_SECONDS = 30 * 24 * 60 * 60;
export const VOTE_INTERVAL_SECONDS = 10 * 60;

export function voteSlotStart(ms: number): number {
  return Math.floor(ms / (VOTE_INTERVAL_SECONDS * 1000)) * VOTE_INTERVAL_SECONDS;
}

export function voteKeys(id: string) {
  return { latest: `votes:bstage:${id}:latest`, history: `votes:bstage:${id}:history` };
}

export function parseKstHour(value: string): number {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}$/.test(value)) throw new Error('Invalid hour');
  const ms = Date.parse(`${value}:00:00+09:00`);
  if (!Number.isFinite(ms) || new Date(ms + 9 * 3600000).toISOString().slice(0, 13) !== value) {
    throw new Error('Invalid hour');
  }
  return ms / 1000;
}

// 시간만 지정한 기존 조회도 지원한다. 분을 지정하면 10분 간격만 허용한다.
export function parseKstSlot(value: string): number {
  if (value.length === 13) return parseKstHour(value);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:(00|10|20|30|40|50)$/.test(value)) throw new Error('Invalid slot');
  return parseKstHour(value.slice(0, 13)) + Number(value.slice(14)) * 60;
}

// 같은 10분 구간의 재시도는 교체하고, 늦게 완료된 이전 요청은 최신값을 덮어쓰지 않는다.
export const SAVE_VOTE_SNAPSHOT = `
local previous = redis.call('GET', KEYS[1])
if previous then
  local old = cjson.decode(previous)
  if old.collected_at_ms >= tonumber(ARGV[3]) then return 0 end
end
redis.call('ZREMRANGEBYSCORE', KEYS[2], ARGV[2], ARGV[2])
redis.call('ZADD', KEYS[2], ARGV[2], ARGV[1])
redis.call('ZREMRANGEBYSCORE', KEYS[2], '-inf', ARGV[4])
redis.call('SET', KEYS[1], ARGV[1])
return 1
`;

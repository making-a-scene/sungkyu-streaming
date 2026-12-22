import { buildVoteRows, comparisonInterval, kstDate, VoteSnapshot } from './voteHistory';

const snapshot = (hour: number, entries: [string, number][]): VoteSnapshot => ({
  hour, updated_at: new Date(hour * 1000).toISOString(),
  totalPollCount: entries.reduce((total, [, count]) => total + count, 0),
  candidates: entries.map(([id, pollCount]) => ({ id, title: '동명이인', pollCount, rank: 1 })),
});

test('정렬 후 후보 ID로 증감 계산: 감소·0·신규 후보·수집 공백', () => {
  const rows = buildVoteRows([
    snapshot(10800, [['b', 8], ['a', 15], ['c', 0]]),
    snapshot(0, [['a', 10], ['b', 10]]),
    snapshot(3600, [['a', 10], ['b', 10]]),
  ]);
  expect(rows[0].cells.get('a')?.delta).toBeNull();
  expect(rows[1].cells.get('a')?.delta).toBe(0);
  expect(rows[2].cells.get('a')?.delta).toBe(5);
  expect(rows[2].cells.get('b')?.delta).toBe(-2);
  expect(rows[2].cells.get('c')?.delta).toBeNull();
  expect(rows[2].previousHour).toBe(3600);
});

test('KST 자정의 첫 행도 전날 마지막 저장과 비교', () => {
  const midnight = Date.parse('2026-12-14T00:00:00+09:00') / 1000;
  const rows = buildVoteRows([snapshot(midnight - 3600, [['a', 10]]), snapshot(midnight, [['a', 15]])]);
  const filtered = rows.filter(row => kstDate(row.hour * 1000) === '2026-12-14');
  expect(filtered).toHaveLength(1);
  expect(filtered[0].cells.get('a')?.delta).toBe(5);
});

test('기존 정각 이력과 새 30분 이력을 구분하고 직전 기록 대비 증감을 계산한다', () => {
  const rows = buildVoteRows([
    snapshot(0, [['a', 10]]), snapshot(3600, [['a', 20]]),
    snapshot(5400, [['a', 25]]), snapshot(10800, [['a', 40]]),
  ]);
  expect(rows).toHaveLength(4);
  expect(rows[2].cells.get('a')?.delta).toBe(5);
  expect(comparisonInterval(rows[2].hour - rows[2].previousHour!)).toBe('30분 전 대비');
  expect(comparisonInterval(rows[3].hour - rows[3].previousHour!)).toBe('1시간 30분 전 대비');
  expect(comparisonInterval(3600)).toBe('1시간 전 대비');
});

test('기존 정각·30분 이력 다음의 10분 기록을 별도 행으로 비교한다', () => {
  const rows = buildVoteRows([
    snapshot(0, [['a', 10]]), snapshot(1800, [['a', 20]]),
    snapshot(2400, [['a', 25]]), snapshot(3000, [['a', 28]]),
  ]);
  expect(rows).toHaveLength(4);
  expect(rows[2].cells.get('a')?.delta).toBe(5);
  expect(rows[3].cells.get('a')?.delta).toBe(3);
  expect(comparisonInterval(rows[2].hour - rows[2].previousHour!)).toBe('10분 전 대비');
});

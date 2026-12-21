export const VOTE_POLLS = [
  { id: '6b1ac171e1a68d9c7d289832', label: '올해의 팬덤' },
  { id: '6b18b1c2a1048d38fcf562f5', label: '하이라이트상' },
  { id: '6b18b22ea1048d38fcf5630a', label: '올해의 아티스트' },
  { id: '6b1ac322e1a68d9c7d28984b', label: '인기상' },
];

export interface VoteCandidate {
  id: string;
  title: string;
  pollCount: number;
  rank: number;
}

export interface VoteSnapshot {
  hour: number; // 30분 구간 시작의 Unix 초. 기존 정각 이력도 같은 필드로 읽는다.
  updated_at: string;
  totalPollCount: number;
  candidates: VoteCandidate[];
}

export function kstDate(ms: number) {
  return new Date(ms + 9 * 3600000).toISOString().slice(0, 10);
}

export function kstTime(ms: number) {
  return new Date(ms + 9 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
}

export function comparisonInterval(seconds: number) {
  const minutes = seconds / 60;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hours ? `${hours}시간` : ''}${hours && rest ? ' ' : ''}${rest ? `${rest}분` : ''} 전 대비`;
}

// 먼저 전체 이력에서 증감을 계산한 뒤 날짜로 거른다. 첫 행도 이전 날짜와 비교할 수 있다.
export function buildVoteRows(snapshots: VoteSnapshot[]) {
  const sorted = [...snapshots].sort((a, b) => a.hour - b.hour);
  return sorted.map((snapshot, index) => {
    const previous = sorted[index - 1];
    const previousCounts = new Map(previous?.candidates.map(candidate => [candidate.id, candidate.pollCount]));
    return {
      ...snapshot,
      previousHour: previous?.hour,
      totalDelta: previous ? snapshot.totalPollCount - previous.totalPollCount : null,
      cells: new Map(snapshot.candidates.map(candidate => {
        const count = previousCounts.get(candidate.id);
        return [candidate.id, { ...candidate, delta: count === undefined ? null : candidate.pollCount - count }];
      })),
    };
  });
}

import React from 'react';
import { buildVoteRows, comparisonInterval, kstTime, VoteCandidate } from '../data/voteHistory';

export function VoteCount({ count, delta }: { count: number; delta: number | null }) {
  return <><strong>{count.toLocaleString('ko-KR')}</strong>
    <span className={`votes-delta ${delta !== null && delta > 0 ? 'positive' : delta !== null && delta < 0 ? 'negative' : ''}`}>
      {delta === null ? '—' : `${delta > 0 ? '+' : ''}${delta.toLocaleString('ko-KR')}표`}
    </span></>;
}

export default function VoteHistoryTable({ rows, candidates }: {
  rows: ReturnType<typeof buildVoteRows>;
  candidates: VoteCandidate[];
}) {
  return <div className="votes-table-scroll" role="region" aria-label="시간별 득표수 표" tabIndex={0}>
    <table className="votes-table">
      <caption>30분 단위 누적 득표수 · 아래 숫자는 직전 저장 시점 대비 증감 (KST)</caption>
      <thead><tr><th scope="col">집계 시간</th><th scope="col">전체 득표수</th>
        {candidates.map(candidate => <th key={candidate.id} scope="col">{candidate.title}</th>)}
      </tr></thead>
      <tbody>{rows.map(row => <tr key={row.hour}>
        <th scope="row"><time title={`수집 시작: ${kstTime(Date.parse(row.updated_at))} KST`}>{kstTime(row.hour * 1000)}</time>
          <small>{row.previousHour === undefined ? '이전 기록 없음' : comparisonInterval(row.hour - row.previousHour)}</small>
        </th>
        <td><VoteCount count={row.totalPollCount} delta={row.totalDelta} /></td>
        {candidates.map(candidate => {
          const cell = row.cells.get(candidate.id);
          return <td key={candidate.id}>{cell ? <VoteCount count={cell.pollCount} delta={cell.delta} /> : <span aria-label="후보 기록 없음">—</span>}</td>;
        })}
      </tr>)}</tbody>
    </table>
  </div>;
}

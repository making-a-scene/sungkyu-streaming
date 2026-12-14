import React, { useEffect, useMemo, useRef, useState } from 'react';
import AdminLogin from '../components/AdminLogin';
import VoteHistoryTable from '../components/VoteHistoryTable';
import { buildVoteRows, kstDate, kstTime, VOTE_POLLS, VoteCandidate, VoteSnapshot } from '../data/voteHistory';
import './admin.css';
import './adminVotes.css';

export default function AdminVotes() {
  const [token, setToken] = useState<string | null>(null);
  const [pollId, setPollId] = useState(VOTE_POLLS[0].id);
  const [snapshots, setSnapshots] = useState<VoteSnapshot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [from, setFrom] = useState(kstDate(Date.now()));
  const [to, setTo] = useState(kstDate(Date.now()));
  const [candidateId, setCandidateId] = useState('');
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);

  async function load(id: string, password: string) {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError('');
    setSnapshots([]);
    try {
      const response = await fetch(`/api/votes?admin=1&pollId=${id}`, {
        headers: { 'x-admin-password': password }, signal: controller.signal, cache: 'no-store',
      });
      if (response.status === 401) {
        setToken(null);
        throw new Error('비밀번호가 올바르지 않거나 변경되었습니다.');
      }
      if (!response.ok) throw new Error('집계 데이터를 불러오지 못했습니다. 다시 시도해 주세요.');
      const data = await response.json();
      if (controller.signal.aborted) return;
      setSnapshots(data.snapshots);
      setToken(password);
    } catch (err) {
      if (!controller.signal.aborted) setError(err instanceof Error ? err.message : '네트워크 오류입니다. 다시 시도해 주세요.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  const rows = useMemo(() => buildVoteRows(snapshots), [snapshots]);
  const candidates = useMemo(() => {
    const all = new Map<string, VoteCandidate>();
    [...rows].reverse().forEach(row => row.candidates.forEach(candidate => {
      if (!all.has(candidate.id)) all.set(candidate.id, candidate);
    }));
    return Array.from(all.values());
  }, [rows]);
  const invalidRange = !from || !to || from > to;
  const visibleRows = invalidRange ? [] : rows.filter(row => {
    const date = kstDate(row.hour * 1000);
    return date >= from && date <= to;
  }).reverse();
  const visibleCandidates = candidates.filter(candidate => !candidateId || candidate.id === candidateId);
  const latest = rows[rows.length - 1];

  if (!token) return <AdminLogin title="투표 집계 관리" loading={loading} error={error}
    onLogin={password => { void load(pollId, password); }} />;

  return <main className="admin admin-votes">
    <header className="admin-header"><h1>투표 집계 관리</h1>
      <button className="admin-logout" onClick={() => {
        request.current?.abort(); setToken(null); setSnapshots([]); setError(''); setLoading(false);
      }}>로그아웃</button>
    </header>
    <div className="admin-tabs" aria-label="투표 선택">
      {VOTE_POLLS.map(poll => <button key={poll.id} aria-pressed={pollId === poll.id}
        className={`admin-tab${pollId === poll.id ? ' active' : ''}`} onClick={() => {
          setPollId(poll.id); setCandidateId(''); void load(poll.id, token);
        }}>{poll.label}</button>)}
    </div>
    <div className="admin-card votes-summary">
      <div><span>최근 저장 시각 (KST)</span><strong>{latest ? kstTime(Date.parse(latest.updated_at)) : '—'}</strong></div>
      <div><span>최근 전체 득표수</span><strong>{latest ? `${latest.totalPollCount.toLocaleString('ko-KR')}표` : '—'}</strong></div>
      <div><span>보관된 시간대</span><strong>{rows.length.toLocaleString('ko-KR')}개</strong></div>
    </div>
    <div className="admin-filterbar votes-filters">
      <label>시작일 (KST)<input type="date" value={from} onChange={event => setFrom(event.target.value)} /></label>
      <label>종료일 (KST)<input type="date" value={to} onChange={event => setTo(event.target.value)} /></label>
      <label>후보<select value={candidateId} onChange={event => setCandidateId(event.target.value)}>
        <option value="">전체 후보</option>
        {candidates.map(candidate => <option key={candidate.id} value={candidate.id}>{candidate.title}</option>)}
      </select></label>
      <button className="admin-logout" onClick={() => { setFrom(kstDate(Date.now())); setTo(kstDate(Date.now())); }}>오늘</button>
      <button className="admin-logout" disabled={!rows.length} onClick={() => {
        setFrom(kstDate(rows[0].hour * 1000)); setTo(kstDate(rows[rows.length - 1].hour * 1000));
      }}>전체 기간</button>
    </div>
    <div className="admin-toolbar">
      <span className="admin-total">{visibleRows.length}개 시간대 · 최신순 · 모든 시간은 KST</span>
      <button className="admin-logout" disabled={loading} onClick={() => { void load(pollId, token); }}>새로고침</button>
    </div>
    <p className="votes-help">각 칸은 누적 득표수와 직전 저장 시점 대비 증감입니다. —는 비교 기록 없음이며, 0표는 변동 없음입니다.
      수집 공백이 있으면 마지막 저장 시점과 비교합니다. 모바일에서는 표를 좌우로 밀어 보세요.</p>
    <div aria-live="polite">
      {loading ? <p className="admin-status">집계 데이터를 불러오는 중…</p>
        : error ? <p className="admin-error" role="alert">{error}</p>
        : invalidRange ? <p className="admin-error">시작일과 종료일을 확인해 주세요.</p>
        : !rows.length ? <p className="admin-status">아직 저장된 집계 데이터가 없습니다.</p>
        : !visibleRows.length ? <p className="admin-status">선택한 기간에 저장된 기록이 없습니다. 전체 기간을 확인해 주세요.</p>
        : <VoteHistoryTable rows={visibleRows} candidates={visibleCandidates} />}
    </div>
  </main>;
}

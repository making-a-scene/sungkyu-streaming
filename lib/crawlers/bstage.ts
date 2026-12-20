import axios from 'axios';
import { voteSlotStart } from '../votes';

const BASE_URL = 'https://bstageplus.com/svc/ranking-poll/api/v1/polls';

export interface VoteCandidate {
  id: string;
  title: string;
  subTitle?: string;
  rank: number;
  pollCount: number;
  percentage?: number;
  voteStopped: boolean;
}

export interface VoteSnapshot {
  poll_id: string;
  title: string;
  progressStatus: string;
  pollStartAt: string;
  pollEndAt: string;
  aggregating: boolean;
  totalCount: number;
  totalPollCount: number;
  candidates: VoteCandidate[];
  updated_at: string;
  collected_at_ms: number;
  hour: number; // 기존 이력과 호환되는 필드명. 값은 10분 구간 시작의 Unix 초.
}

const isCount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

export async function crawlBstage(pollId: string): Promise<VoteSnapshot> {
  const collectedAt = Date.now();
  const request = (path: string, params?: Record<string, string | number>) =>
    axios.get(`${BASE_URL}/${pollId}${path}`, { params, timeout: 15000 });
  const { data: metadata } = await request('');
  if (!metadata || typeof metadata.title !== 'string' ||
      !['IN_PROGRESS', 'UPCOMING', 'ENDED'].includes(metadata.progressStatus) ||
      !Number.isFinite(Date.parse(metadata.pollStartAt)) ||
      !Number.isFinite(Date.parse(metadata.pollEndAt)) || typeof metadata.aggregating !== 'boolean') {
    throw new Error('Invalid poll metadata');
  }

  const candidates: VoteCandidate[] = [];
  const ids = new Set<string>();
  let cursor: string | undefined;
  let totalCount: number | undefined;
  let totalPollCount = 0;
  for (let page = 0; page < 100; page++) {
    const { data } = await request('/candidates', { size: 999, ...(cursor ? { cursor } : {}) });
    if (!data || data.exposePollCount === false || !isCount(data.totalCount) ||
        !isCount(data.totalPollCount) || !Array.isArray(data.candidates?.content) ||
        typeof data.candidates.hasNext !== 'boolean') throw new Error('Invalid or hidden vote data');
    if (totalCount !== undefined && totalCount !== data.totalCount) throw new Error('Candidate list changed during crawl');
    totalCount = data.totalCount;
    totalPollCount = data.totalPollCount;
    for (const candidate of data.candidates.content) {
      if (!candidate || typeof candidate.id !== 'string' || !candidate.id || ids.has(candidate.id) ||
          typeof candidate.title !== 'string' || !isCount(candidate.pollCount) ||
          !Number.isSafeInteger(candidate.rank) || typeof candidate.voteStopped !== 'boolean') {
        throw new Error('Invalid or duplicate candidate');
      }
      ids.add(candidate.id);
      candidates.push({
        id: candidate.id, title: candidate.title, subTitle: candidate.subTitle,
        rank: candidate.rank, pollCount: candidate.pollCount,
        percentage: candidate.percentage, voteStopped: candidate.voteStopped,
      });
    }
    if (!data.candidates.hasNext) {
      if (candidates.length !== totalCount) throw new Error('Incomplete candidate list');
      return {
        poll_id: pollId, title: metadata.title, progressStatus: metadata.progressStatus,
        pollStartAt: metadata.pollStartAt, pollEndAt: metadata.pollEndAt,
        aggregating: metadata.aggregating, totalCount: data.totalCount, totalPollCount, candidates,
        updated_at: new Date(collectedAt + 9 * 3600000).toISOString().replace('Z', '+09:00'),
        collected_at_ms: collectedAt, hour: voteSlotStart(collectedAt),
      };
    }
    if (!data.candidates.content.length) throw new Error('Empty candidate page');
    cursor = candidates[candidates.length - 1].id;
  }
  throw new Error('Candidate page limit exceeded');
}

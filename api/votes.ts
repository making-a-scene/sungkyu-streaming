import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from 'redis';
import { POLL_IDS, parseKstHour, voteKeys } from '../lib/votes';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const admin = req.query.admin === '1';
  if (admin) {
    res.setHeader('Cache-Control', 'private, no-store');
    if (!process.env.ADMIN_PASSWORD || req.headers['x-admin-password'] !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }
  const { pollId, at, from, to } = req.query;
  let start: number | undefined;
  let end: number | undefined;
  try {
    if (typeof pollId !== 'string' || !POLL_IDS.some(id => id === pollId)) throw new Error('Invalid pollId');
    for (const value of [at, from, to]) {
      if (value !== undefined && typeof value !== 'string') throw new Error('Invalid query');
    }
    if (at !== undefined && (from !== undefined || to !== undefined)) throw new Error('Use at or from/to');
    if (to !== undefined && from === undefined) throw new Error('to requires from');
    if (typeof at === 'string') {
      start = parseKstHour(at);
      end = start + 3600;
    } else if (typeof from === 'string') {
      start = parseKstHour(from);
      end = typeof to === 'string' ? parseKstHour(to) + 3600 : Math.floor(Date.now() / 1000) + 1;
      if (end <= start) throw new Error('Invalid range');
    }
  } catch {
    return res.status(400).json({ error: 'Provide a valid pollId and KST hours (YYYY-MM-DDTHH); use at or from/to' });
  }
  const redis = createClient({ url: process.env.REDIS_URL, socket: { connectTimeout: 10000, reconnectStrategy: false } });
  redis.on('error', error => console.error('Vote Redis error:', error));
  try {
    if (!process.env.REDIS_URL) throw new Error('REDIS_URL is required');
    await redis.connect();
    const keys = voteKeys(pollId as string);
    let data: unknown;
    if (admin) {
      const entries = await redis.zRange(keys.history, 0, -1);
      return res.status(200).json({ count: entries.length, snapshots: entries.map(entry => JSON.parse(entry)) });
    } else if (start !== undefined) {
      const entries = await redis.zRangeByScore(keys.history, start, `(${end}`);
      if (!entries.length) return res.status(404).json({ error: 'No vote data for this period' });
      const snapshots = entries.map(entry => JSON.parse(entry));
      data = at !== undefined ? snapshots[0] : { count: snapshots.length, snapshots };
    } else {
      const latest = await redis.get(keys.latest);
      if (!latest) return res.status(404).json({ error: 'No vote data available' });
      data = JSON.parse(latest);
    }
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    return res.status(200).json(data);
  } catch (error) {
    console.error('Failed to fetch votes:', error);
    return res.status(500).json({ error: 'Failed to fetch votes' });
  } finally {
    if (redis.isOpen) redis.destroy();
  }
}

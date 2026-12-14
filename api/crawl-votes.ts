import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from 'redis';
import { crawlBstage } from '../lib/crawlers/bstage';
import { POLL_IDS, RETENTION_SECONDS, SAVE_VOTE_SNAPSHOT, voteKeys } from '../lib/votes';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const redis = createClient({ url: process.env.REDIS_URL, socket: { connectTimeout: 10000, reconnectStrategy: false } });
  redis.on('error', error => console.error('Vote Redis error:', error));
  try {
    if (!process.env.REDIS_URL) throw new Error('REDIS_URL is required');
    await redis.connect();
    const results = await Promise.allSettled(POLL_IDS.map(async id => {
      const snapshot = await crawlBstage(id);
      const keys = voteKeys(id);
      const saved = await redis.eval(SAVE_VOTE_SNAPSHOT, {
        keys: [keys.latest, keys.history],
        arguments: [JSON.stringify(snapshot), String(snapshot.hour), String(snapshot.collected_at_ms),
          String(snapshot.hour - RETENTION_SECONDS)],
      });
      return { poll_id: id, saved: saved === 1, updated_at: snapshot.updated_at, candidates: snapshot.totalCount };
    }));
    const polls = results.map((result, index) => {
      if (result.status === 'fulfilled') return { ok: true, ...result.value };
      console.error(`Vote crawl failed: ${POLL_IDS[index]}`, result.reason);
      return { ok: false, poll_id: POLL_IDS[index], error: 'Crawl or storage failed' };
    });
    const ok = polls.every(poll => poll.ok);
    return res.status(ok ? 200 : 500).json({ ok, polls });
  } catch (error) {
    console.error('Vote crawl failed:', error);
    return res.status(500).json({ error: 'Vote crawl failed' });
  } finally {
    if (redis.isOpen) redis.destroy();
  }
}

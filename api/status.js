import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN,
});

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  try {
    const raw = await redis.get('noc-status');
    if (!raw) {
      return res.status(404).json({ error: 'No data synced yet' });
    }

    const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}



import { list } from '@vercel/blob';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  try {
    const { blobs } = await list({ prefix: 'noc-status.json', limit: 1 });
    if (!blobs || blobs.length === 0) {
      return res.status(404).json({ error: 'No data synced yet' });
    }

    const response = await fetch(blobs[0].url + '?t=' + Date.now());
    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to fetch blob data' });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN,
});

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { secret, data } = req.body || {};
  const expectedSecret = process.env.SYNC_SECRET || 'noc-secret-1234';

  if (secret !== expectedSecret) {
    return res.status(401).json({ error: 'Unauthorized: Invalid secret' });
  }

  if (!data) {
    return res.status(400).json({ error: 'Missing payload data' });
  }

  try {
    await redis.set('noc-status', JSON.stringify(data));
    return res.status(200).json({ ok: true, storage: 'upstash-redis' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}



import { put } from '@vercel/blob';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { secret, data } = req.body || {};
  const expectedSecret = process.env.SYNC_SECRET || 'noc-secret-1234';

  if (secret !== expectedSecret) {
    return res.status(401).json({ error: 'Unauthorized: Invalid secret' });
  }

  if (!data) {
    return res.status(400).json({ error: 'Missing payload data' });
  }

  try {
    const blob = await put('noc-status.json', JSON.stringify(data), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true
    });

    return res.status(200).json({ ok: true, url: blob.url });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getDb } from '../lib/mongodb.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const db = await getDb();
    const scansCollection = db.collection('scans');

    const pipeline = [
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          scams: {
            $sum: { $cond: [{ $eq: ['$verdict', 'SCAM'] }, 1, 0] }
          },
          suspicious: {
            $sum: { $cond: [{ $eq: ['$verdict', 'SUSPICIOUS'] }, 1, 0] }
          },
          safe: {
            $sum: { $cond: [{ $eq: ['$verdict', 'SAFE'] }, 1, 0] }
          }
        }
      }
    ];

    const result = await scansCollection.aggregate(pipeline).toArray();

    if (result.length === 0) {
      return res.status(200).json({
        total: 0,
        scams: 0,
        suspicious: 0,
        safe: 0
      });
    }

    const stats = result[0];
    return res.status(200).json({
      total: stats.total,
      scams: stats.scams,
      suspicious: stats.suspicious,
      safe: stats.safe
    });
  } catch (error) {
    console.error('Stats error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

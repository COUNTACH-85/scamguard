import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getDb } from '../lib/mongodb.js';
import { ObjectId } from 'mongodb';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const db = await getDb();
    const scansCollection = db.collection('scans');

    // POST - Save a new scan
    if (req.method === 'POST') {
      const scanData = req.body;

      if (!scanData) {
        return res.status(400).json({ error: 'Scan data is required' });
      }

      const result = await scansCollection.insertOne({
        ...scanData,
        createdAt: new Date()
      });

      return res.status(201).json({
        ...scanData,
        id: result.insertedId.toString()
      });
    }

    // GET - Get scan history
    if (req.method === 'GET') {
      const { userId, limit = '100' } = req.query;

      const query = userId ? { userId: userId as string } : {};
      const scans = await scansCollection
        .find(query)
        .sort({ timestamp: -1 })
        .limit(parseInt(limit as string))
        .toArray();

      const formattedScans = scans.map(scan => ({
        ...scan,
        id: scan._id.toString(),
        _id: undefined
      }));

      return res.status(200).json(formattedScans);
    }

    // DELETE - Clear all scans (admin only)
    if (req.method === 'DELETE') {
      await scansCollection.deleteMany({});
      return res.status(200).json({ message: 'All scans cleared' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Scans error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

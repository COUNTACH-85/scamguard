import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getDb } from './lib/mongodb.js';
import { hashPassword } from './lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const db = await getDb();
    const usersCollection = db.collection('users');

    // Check if admin already exists
    const existingAdmin = await usersCollection.findOne({ email: 'admin@scamguard.io' });
    
    if (existingAdmin) {
      return res.status(200).json({ message: 'Admin user already exists' });
    }

    // Create default admin user
    await usersCollection.insertOne({
      name: 'Security Admin',
      email: 'admin@scamguard.io',
      password: hashPassword('password123'),
      role: 'admin',
      createdAt: new Date()
    });

    // Create indexes
    await usersCollection.createIndex({ email: 1 }, { unique: true });
    await usersCollection.createIndex({ token: 1 });
    
    const scansCollection = db.collection('scans');
    await scansCollection.createIndex({ userId: 1 });
    await scansCollection.createIndex({ timestamp: -1 });
    await scansCollection.createIndex({ verdict: 1 });

    return res.status(201).json({ 
      message: 'Database initialized successfully',
      admin: {
        email: 'admin@scamguard.io',
        password: 'password123'
      }
    });
  } catch (error) {
    console.error('Seed error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

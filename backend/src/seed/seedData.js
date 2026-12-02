import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { ensureDemoSanctuaryUser } from './seedService.js';

async function runSeed() {
  try {
    await connectDB();
    const user = await ensureDemoSanctuaryUser();
    console.log(`Seeded Sanctuary successfully for ${user.name} (${user.email}).`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

runSeed();

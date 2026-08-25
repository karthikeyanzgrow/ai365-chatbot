import 'dotenv/config';
import { db } from '../src/db';
import { admins } from '../src/db/schema';
import bcrypt from 'bcryptjs';

async function main() {
  try {
    const hash = await bcrypt.hash('23082004', 10);
    await db.insert(admins).values({ name: 'Karthikeyan', phone: '8248119797', passwordHash: hash });
    console.log('Seeded admin!');
  } catch (e) {
    console.error('Error or already seeded:', e);
  }
  process.exit(0);
}
main();
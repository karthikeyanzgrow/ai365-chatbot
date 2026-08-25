import { NextResponse } from 'next/server';
import { db } from '@/db';
import { admins } from '@/db/schema';
import { desc } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    const adminList = await db.select({
      id: admins.id,
      name: admins.name,
      phone: admins.phone,
      createdAt: admins.createdAt,
    }).from(admins).orderBy(desc(admins.createdAt));
    return NextResponse.json({ admins: adminList });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, phone, password } = await request.json();

    if (!name || !phone || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await db.insert(admins).values({
      name,
      phone,
      passwordHash,
    }).returning({
      id: admins.id,
      name: admins.name,
      phone: admins.phone,
    });

    return NextResponse.json({ admin: result[0] }, { status: 201 });
  } catch (error: any) {
    if (error.code === '23505') { // unique_violation
      return NextResponse.json({ error: 'Phone number already exists' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

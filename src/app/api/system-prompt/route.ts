import { NextResponse } from 'next/server';
import { db } from '@/db';
import { systemPrompts } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (!file.name.endsWith('.md')) {
      return NextResponse.json({ error: 'File must be a markdown (.md) file' }, { status: 400 });
    }

    const textContent = await file.text();

    // Mark all existing prompts as inactive
    await db.update(systemPrompts).set({ isActive: false }).where(eq(systemPrompts.isActive, true));

    // Insert the new prompt
    await db.insert(systemPrompts).values({
      content: textContent,
      isActive: true,
    });

    return NextResponse.json({ success: true, message: 'System prompt updated successfully.' });
  } catch (error) {
    console.error('Error uploading system prompt:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const activePrompts = await db
      .select()
      .from(systemPrompts)
      .where(eq(systemPrompts.isActive, true))
      .limit(1);
      
    if (activePrompts.length > 0) {
      return NextResponse.json({ prompt: activePrompts[0].content });
    } else {
      return NextResponse.json({ prompt: null });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

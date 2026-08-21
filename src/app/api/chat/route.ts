import { streamText, Message, smoothStream, tool } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';
import { db } from '@/db';
import { systemPrompts, chats, messages as messagesTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export const maxDuration = 30; // Allow up to 30 seconds for the request
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { messages, chatId } = await req.json();

    // 1. Get Active System Prompt
    const activePrompts = await db
      .select()
      .from(systemPrompts)
      .where(eq(systemPrompts.isActive, true))
      .limit(1);

    const basePrompt = activePrompts.length > 0 
      ? activePrompts[0].content 
      : "You are a helpful AI assistant for AI365. Please wait until the admin uploads a system prompt.";

    const systemPromptContent = `${basePrompt}

CRITICAL INSTRUCTION: You are a Level 1 Support Agent. Attempt to answer the user's question first. However, if the user explicitly asks for a human, expresses deep frustration, or asks a highly complex billing/account question that you cannot solve, you MUST use the \`escalateToHuman\` tool immediately.`;

    // 2. Ensure Chat Exists
    let currentChatId = chatId;
    if (!currentChatId) {
      const newChat = await db.insert(chats).values({}).returning({ id: chats.id });
      currentChatId = newChat[0].id;
    }

    // Extract text safely depending on if it has parts or content
    const extractText = (msg: any) => {
      if (msg.content) return msg.content;
      if (msg.parts && Array.isArray(msg.parts)) {
        return msg.parts.filter((p: any) => p.type === 'text').map((p: any) => p.text).join('\n');
      }
      return '';
    };

    const coreMessages = messages.map((m: any) => ({
      role: m.role === 'user' || m.role === 'assistant' || m.role === 'system' ? m.role : 'user',
      content: extractText(m),
    }));

    // 3. Save User Message to DB
    const lastMessage = messages[messages.length - 1];
    if (lastMessage.role === 'user') {
      await db.insert(messagesTable).values({
        chatId: currentChatId,
        role: 'user',
        content: extractText(lastMessage),
      });
    }

    // 4. Generate response using streamText and Gemini
    const result = streamText({
      model: google('gemini-3.6-flash'),
      system: systemPromptContent,
      messages: coreMessages,
      maxSteps: 3,
      tools: {
        escalateToHuman: tool({
          description: 'Escalate the current chat to a human support agent. Use this ONLY when the user explicitly asks for a human, is very frustrated, or has a complex issue you cannot solve.',
          parameters: z.object({
            reason: z.string().describe('The reason for escalation (e.g., "User requested human", "Complex billing issue")'),
          }),
          execute: async ({ reason }) => {
            console.log(`[ESCALATION] Chat ${currentChatId} escalated. Reason: ${reason}`);
            // Update chat status in DB to escalated
            await db.update(chats)
              .set({ status: 'escalated', updatedAt: new Date() })
              .where(eq(chats.id, currentChatId));
            return `Success. The chat has been escalated to a human. Tell the user politely that a human will review their ticket soon.`;
          },
        }),
      },
      experimental_transform: smoothStream({ delayInMs: 15, chunking: 'word' }),
      async onFinish({ text, toolCalls, toolResults, finishReason, usage }) {
        // 5. Save Assistant Message to DB when generation finishes
        try {
          await db.insert(messagesTable).values({
            chatId: currentChatId,
            role: 'assistant',
            content: text,
          });
          
          await db.update(chats)
            .set({ updatedAt: new Date() })
            .where(eq(chats.id, currentChatId));
        } catch (dbError) {
          console.error("Failed to save assistant message to DB", dbError);
        }
      },
    });

    // 6. Return Streaming Response with Chat ID header so client knows the ID
    const response = result.toUIMessageStreamResponse({
      headers: {
        'x-chat-id': currentChatId,
        'X-Accel-Buffering': 'no',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive'
      },
    });
    
    return response;
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

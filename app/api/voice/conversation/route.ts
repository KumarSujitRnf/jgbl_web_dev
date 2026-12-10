import { NextResponse } from 'next/server';
import { z } from 'zod';
import { AXIOM_SYSTEM_PROMPT } from '@/lib/axiom-prompt';

export const dynamic = 'force-dynamic';

const conversationSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().trim().min(1).max(6000),
  })).min(1).max(40),
});

export async function POST(request: Request) {
  try {
    const parsed = conversationSchema.safeParse(await request.json());
    if (!parsed.success || parsed.data.messages.at(-1)?.role !== 'user') {
      return NextResponse.json({ error: 'Please send a valid conversation ending with your message.' }, { status: 400 });
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Astra is unavailable right now. You can still use the links to contact Christian.' }, { status: 503 });
    }

    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(30000),
      body: JSON.stringify({
        model: 'gemini-2.5-flash',
        messages: [{ role: 'system', content: AXIOM_SYSTEM_PROMPT }, ...parsed.data.messages],
        temperature: 0.55,
        // Gemini 2.5 supports disabling thinking for a short, conversational reply.
        // Leave enough output room to finish the answer rather than clipping it.
        reasoning_effort: 'none',
        max_tokens: 700,
      }),
    });

    if (!response.ok) {
      console.error('[ASTRA] Conversation provider failed:', response.status);
      return NextResponse.json({ error: "I'm having trouble responding. Please try again, or use the links to reach Christian." }, { status: 502 });
    }
    const data = await response.json();
    const choice = data.choices?.[0];
    const message = choice?.message?.content?.trim();
    // Do not speak partial, filtered, or empty output as though it were a complete answer.
    if (!message || choice?.finish_reason !== 'stop') {
      return NextResponse.json({ error: "I couldn't finish that response. Please try again, or use the links to reach Christian." }, { status: 502 });
    }
    return NextResponse.json({ message });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }
    console.error('[ASTRA] Conversation request failed');
    return NextResponse.json({ error: 'The connection was interrupted. Please try again, or contact Christian using the links below.' }, { status: 502 });
  }
}

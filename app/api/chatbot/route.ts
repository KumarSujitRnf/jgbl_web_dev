import { NextResponse } from 'next/server';
import { routeMessage, buildSystemPrompt } from '@/lib/board-members';

export const dynamic = 'force-dynamic';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(request: Request) {
  try {
    const { messages } = await request.json() as { messages: Message[] };

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      );
    }

    // Check if API key exists
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not configured');
      return NextResponse.json(
        { message: "I'm having trouble connecting right now. Please try using our contact form instead!" },
        { status: 200 }
      );
    }

    // ─── Board Member Routing ────────────────────────────────────────
    const latestUserMessage = [...messages].reverse().find(m => m.role === 'user');
    const routerResult = latestUserMessage
      ? routeMessage(latestUserMessage.content)
      : routeMessage('');

    const systemPrompt = buildSystemPrompt(routerResult);

    console.log(`[Board Router] Persona: ${routerResult.member.name} | Confidence: ${routerResult.confidence.toFixed(2)} | Legal: ${routerResult.member.isLegal}`);

    // ─── Call Gemini API (OpenAI-compatible endpoint) ─────────────────
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GEMINI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 500
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', response.status, errorText);
      throw new Error(`Failed to get response from AI: ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices?.[0]?.message?.content ||
      "I'm having trouble responding right now. Could you try asking in a different way?";

    return NextResponse.json({
      message: assistantMessage,
      _meta: {
        persona: routerResult.member.name,
        confidence: routerResult.confidence,
      }
    });

  } catch (error) {
    console.error('Chatbot error:', error);
    return NextResponse.json(
      { message: "I'm having a bit of trouble right now. Feel free to use our contact form, and someone from our team will get back to you soon!" },
      { status: 200 }
    );
  }
}

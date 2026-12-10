import { NextResponse } from 'next/server';
import { AXIOM_SYSTEM_PROMPT } from '@/lib/axiom-prompt';
import { ASTRA_VOICE_ID, AXIOM_WELCOME } from '@/lib/axiom-public';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    voiceId: ASTRA_VOICE_ID,
    systemInstruction: AXIOM_SYSTEM_PROMPT,
    firstMessage: AXIOM_WELCOME,
  });
}

export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { ASTRA_VOICE_ID } from '@/lib/axiom-public';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (typeof text !== 'string' || !text.trim() || text.length > 6000) {
      return NextResponse.json(
        { error: 'Please provide between 1 and 6000 characters of text' },
        { status: 400 }
      );
    }

    // Use ElevenLabs API
    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'ElevenLabs API key not configured' },
        { status: 500 }
      );
    }

    // Call ElevenLabs API
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${ASTRA_VOICE_ID}`,
      {
        method: 'POST',
        signal: AbortSignal.timeout(20000),
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_flash_v2_5',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
          },
        }),
      }
    );

    if (!response.ok) {
      console.error('ElevenLabs speech request failed:', response.status);
      return NextResponse.json(
        { error: 'Failed to generate speech' },
        { status: response.status }
      );
    }

    // Get audio buffer
    const audioBuffer = await response.arrayBuffer();

    // Return audio as base64
    const base64Audio = Buffer.from(audioBuffer).toString('base64');

    return NextResponse.json({
      audio: base64Audio,
      contentType: 'audio/mpeg',
    });
  } catch (error: any) {
    console.error('Error generating speech:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

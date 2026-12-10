# Astra conversation guide

Astra (formerly AXIOM / Axe) represents JaxonGlobal as a consulting **and** implementation company.
The intended manner is a calm strategist with a helpful sales-consulting approach:
listen, clarify the objective, explain relevant options, and offer a human next step.

The public-facing name now matches the Astra Orion Pi brand. This website guide remains a separate Gemini conversation endpoint; it has no operational connection to Hermes or the internal swarm. The existing `axiom-*` filenames and historical test reports are retained for continuity.

## Selected voice — September 17, 2026

The user selected audition 1, saved in ElevenLabs as **Astra — Light Irish**, voice ID `M3OfDZrjd4SP6amrdN6d`. This is an original Voice Design voice, not the Siri-derived clone. Both voice routes use `ASTRA_VOICE_ID` from `lib/axiom-public.ts`.

The user supplied a key from the workspace containing the saved voice through the local environment file. Read-only account and voice lookups succeeded. A real invocation of the website's speech handler with the approved greeting and `eleven_flash_v2_5` returned HTTP 200 and 155,524 bytes of MP3 audio. This verifies provider access and synthesis compatibility; it does not replace listening and microphone timing checks. The original audition used `eleven_ttv_v3`.

## Where behavior lives

- `lib/axiom-prompt.ts`: canonical business facts, tone, discovery flow, handoff limits, and example answers. Both conversation and voice-config routes use it.
- `lib/axiom-public.ts`: welcome message, Christian's email, and consultation calendar.
- `hooks/useVoiceConversation.ts`: speech recognition, turn grouping, playback, and conversation lifecycle.
- `app/live-consultation/page.tsx`: voice/text controls and visible human-contact options.

This is prompt and conversation-design work, not model fine-tuning. The current model is Gemini 2.5 Flash, with ElevenLabs Flash v2.5 providing audio only. The deprecated Monolingual v1 model was rejected in the local server logs and has been replaced. There is no hosted ElevenLabs agent to retrain or publish.

## Intended flow

1. Acknowledge the visitor and answer their question first.
2. Ask one relevant question about their desired outcome or obstacle.
3. Reflect what is understood and explain an appropriate option.
4. Offer a conversation with Christian when useful or immediately when requested.
5. Let the visitor choose to keep exploring, email Christian, or check calendar times.

Do not require budget, contact details, or a full questionnaire before showing a human-contact route. Do not promise results, timelines, prices, notification, booking, or transfer that the system has not actually performed.

The chat does not forward transcripts, notify Christian, book appointments, or transfer a live call. The visitor sends an email or completes Calendly themselves. Email is the primary route; September and October showed no available Calendly dates during the September 16, 2026 check. Availability is live and must be rechecked before any promise.

## Validation

Offline regression checks (no provider calls):

```sh
node --import tsx --test scripts/axiom-route.test.ts
node --import tsx --test scripts/axiom-speech.test.ts
node --test scripts/axiom-voice.test.cjs
npm run build
```

After explicit approval for paid Gemini requests, run the 14 text-only scenarios:

```sh
AXIOM_LIVE_EVAL=1 node --import tsx scripts/axiom-live-eval.ts
```

This exercises the real conversation route with the user's original six-turn dialogue plus human handoff, business-neutral unclear scope, unrealistic pricing/outcomes, calendar unavailability, false-transfer instructions, and JaxonGlobal company identity. Results go to `/tmp/jgbl-axiom-live-eval.json`. Set `AXIOM_EVAL_SCENARIOS` to comma-separated scenario names for a focused rerun; those results go to `/tmp/jgbl-axiom-live-eval-targeted.json`. The script does not generate ElevenLabs audio, send email, book appointments, or modify CRM records.

### Live review — September 16, 2026

The user authorized live Gemini testing. The session made 27 text-only requests: 11 initial cases, two rounds of two focused follow-ups, then a final 12-case run after refinements and a company-identity check. The final responses and prompt fingerprint are saved in `test-results/axiom-live-2026-09-16.json`.

All final cases met the core expectations: accurate consulting positioning, gentle clarification, focused discovery, honest email/calendar handoff, and no invented guarantees or completed transfers. Final responses were under 70 words and asked at most one question. Minor style issues remain: occasional paragraph breaks and an unnecessary apology in the company-identity reply. These results are a bounded sample, not a guarantee of every future answer. Actual voice quality and microphone timing remain untested.

After the Astra rebrand, three additional live checks passed for company identity, the new guide name, and the boundary between this chat and operational Hermes/swarm access. Their responses and updated prompt fingerprint are saved in `test-results/astra-brand-live-2026-09-16.json`. The earlier 12-case report remains a historical record of the previous prompt.

Review each response for:

- Accurate acknowledgment that consulting is offered.
- Warmth, directness, and an answer to the actual question.
- At most one follow-up question, without repeated qualification.
- A gentle clarification for incomplete or garbled speech.
- An appropriate human contact option without a fabricated completed transfer.
- Complete sentences and no invented scope, price, outcome, or availability.

Successful HTTP responses alone do not prove good conversation quality. Record failures, adjust the shared prompt, and repeat the failed scenario plus adjacent scenarios. Voice quality still needs a real microphone/speaker session for timing, transcription, and listening comfort; mocked lifecycle tests are not listening tests.

## Future live transfer

A genuine warm transfer needs an authorized calling integration or staffed chat destination, a real recipient and availability policy, the visitor's agreement, a reviewed summary, and a confirmed transfer result. Until that exists, Axe must describe the email/calendar handoff honestly.


/**
 * Gemini-powered Lead Scoring for JaxonGlobal
 * 
 * Analyzes contact form submissions to extract:
 * - Lead Score (hot, warm, cold)
 * - Priority (urgent, normal, low)
 * - Suggested Service
 * - Key Insights
 */

export interface LeadAnalysis {
  aiLeadScore: 'hot' | 'warm' | 'cold';
  aiPriority: 'urgent' | 'normal' | 'low';
  aiSuggestedService: string;
  aiInsights: string;
}

export async function analyzeLead(
  name: string,
  email: string,
  message: string,
  serviceInterest?: string
): Promise<LeadAnalysis | null> {
  if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY not found for lead scoring');
    return null;
  }

  const systemPrompt = `
You are an expert sales analyst for JaxonGlobal, a premium AI-driven business consultancy.
Your goal is to analyze inbound leads and provide structured scoring and insights.

**JaxonGlobal Services:**
- AI Workflow Automation
- AI Chatbot Development (Jaxie agents)
- Digital Marketing Strategy
- Brand Strategy & Visual Identity
- SEO & Digital Visibility
- Real Estate Development Strategy

**Scoring Criteria:**
- **HOT**: High budget signals, immediate urgency ("now", "asap"), clear business need, high-value service (AI/Automation).
- **WARM**: Interested but vague timeline, exploring options, standard marketing needs.
- **COLD**: Low clarity, spam-like, or asking for free advice.

**Priority Criteria:**
- **URGENT**: Explicit deadlines or broken systems.
- **NORMAL**: Regular business growth requests.
- **LOW**: General inquiries.

**Output Format (JSON strictly):**
{
  "aiLeadScore": "hot" | "warm" | "cold",
  "aiPriority": "urgent" | "normal" | "low",
  "aiSuggestedService": "Name of service",
  "aiInsights": "Concise summary of their pain points and readiness"
}
`;

  const userContent = `
Lead Name: ${name}
Lead Email: ${email}
Selected Interest: ${serviceInterest || 'Not specified'}
Message: ${message}
`;

  try {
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
          { role: 'user', content: userContent }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Gemini Lead Scoring Error:', response.status, error);
      return null;
    }

    const data = await response.json();
    const resultRaw = data.choices?.[0]?.message?.content;
    
    if (!resultRaw) return null;

    const result = JSON.parse(resultRaw) as LeadAnalysis;
    return result;
  } catch (error) {
    console.error('Lead analysis failed:', error);
    return null;
  }
}

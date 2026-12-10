import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { analyzeLead } from '@/lib/ai-scoring';
import { syncOrCreateGHLContact, sendGHLEmail } from '@/lib/ghl-api';
import { GHL_TAGS } from '@/lib/ghl-config';
import {
  getHotLeadEmail,
  getWarmLeadEmail,
  getColdLeadEmail,
  getAdminNotificationEmail,
} from '@/lib/email-templates';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, companyName, phone, serviceInterest, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: {
        name,
        email,
        companyName: companyName || null,
        phone: phone || null,
        serviceInterest: serviceInterest || null,
        message,
        status: 'new',
      },
    });

    // ─── Gemini Lead Scoring ──────────────────────────────────────────
    let analysis = null;
    try {
      analysis = await analyzeLead(name, email, message, serviceInterest);
      if (analysis) {
        await prisma.contactSubmission.update({
          where: { id: submission.id },
          data: {
            ...analysis,
            aiAnalyzedAt: new Date(),
          },
        });
        console.log(`[AI Scoring] Lead ${submission.id} scored as ${analysis.aiLeadScore}`);
      }
    } catch (aiError) {
      console.error('Background AI lead scoring failed:', aiError);
    }

    const leadScore = analysis?.aiLeadScore || 'cold';

    // ─── GHL Synchronization ──────────────────────────────────────────
    try {
      const [firstName, ...lastNameParts] = name.split(' ');
      const lastName = lastNameParts.join(' ');

      // Determine score-tier tag
      const scoreTag =
        leadScore === 'hot'
          ? GHL_TAGS.APEX_HOT
          : leadScore === 'warm'
          ? GHL_TAGS.APEX_WARM
          : GHL_TAGS.APEX_COLD;

      const ghlContactId = await syncOrCreateGHLContact({
        firstName,
        lastName: lastName || undefined,
        email,
        phone: phone || undefined,
        companyName: companyName || undefined,
        tags: [GHL_TAGS.WEBSITE_LEAD, GHL_TAGS.CONSULTANCY, scoreTag],
        customFields: [
          { key: 'service_interest', value: serviceInterest || 'General Inquiry' },
          { key: 'lead_score', value: leadScore },
          { key: 'ai_insights', value: analysis?.aiInsights || '' },
        ],
      });

      if (ghlContactId) {
        // ─── Admin Notification ─────────────────────────────────────
        const adminEmail = getAdminNotificationEmail(
          name,
          email,
          serviceInterest || '',
          message,
          leadScore,
          analysis?.aiInsights || ''
        );
        await sendGHLEmail({
          contactId: ghlContactId,
          subject: adminEmail.subject,
          htmlBody: adminEmail.html,
          fromName: 'JaxonGlobal Website',
          fromEmail: 'noreply@jaxonglobal.com',
        });

        // ─── Score-Tiered Welcome Email ─────────────────────────────
        const welcomeEmail =
          leadScore === 'hot'
            ? getHotLeadEmail(name, serviceInterest || '')
            : leadScore === 'warm'
            ? getWarmLeadEmail(name, serviceInterest || '')
            : getColdLeadEmail(name, serviceInterest || '');

        await sendGHLEmail({
          contactId: ghlContactId,
          subject: welcomeEmail.subject,
          htmlBody: welcomeEmail.html,
          fromName: 'JaxonGlobal',
          fromEmail: 'noreply@jaxonglobal.com',
        });

        console.log(`[GHL Sync] Lead ${name} synced as ${leadScore.toUpperCase()} with ID ${ghlContactId}`);
      }
    } catch (ghlError) {
      console.error('GHL synchronization failed:', ghlError);
    }

    // Return score to frontend for personalized confirmation screen
    return NextResponse.json(
      {
        message: 'Brief received. An operator is reviewing your submission.',
        submissionId: submission.id,
        leadScore,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to submit contact form. Please try again.' },
      { status: 500 }
    );
  }
}

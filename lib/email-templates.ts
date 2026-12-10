// ─── Apex Operator Email Templates ─────────────────────────────
// Score-tiered HTML emails that mirror the JaxonGlobal brand identity.
// Each template uses the same dark + cyan aesthetic as the website.

const BRAND_STYLES = `
  <style>
    body { margin: 0; padding: 0; background: #050507; font-family: 'Helvetica Neue', Arial, sans-serif; }
    .container { max-width: 600px; margin: 0 auto; background: #0a0a12; border: 1px solid rgba(0,229,255,0.15); }
    .header { padding: 32px 40px 24px; border-bottom: 1px solid rgba(0,229,255,0.1); }
    .header .logo-text { font-size: 14px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #00E5FF; }
    .header .tagline { font-size: 11px; letter-spacing: 0.15em; color: rgba(240,242,245,0.4); margin-top: 4px; }
    .accent-bar { height: 2px; background: linear-gradient(90deg, #00E5FF, transparent); }
    .body { padding: 40px; color: #F0F2F5; line-height: 1.7; font-size: 15px; }
    .body h2 { font-size: 22px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; margin: 0 0 16px; }
    .body .cyan { color: #00E5FF; }
    .body .gold { color: #D4941A; }
    .body p { margin: 0 0 16px; color: rgba(240,242,245,0.85); }
    .body .label { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(0,229,255,0.6); margin-bottom: 4px; }
    .cta-btn { display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #D4941A, #b8800f); color: #050507; font-weight: 800; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; margin: 24px 0; }
    .cta-btn:hover { background: linear-gradient(135deg, #e6a520, #D4941A); }
    .timeline { margin: 24px 0; padding: 0; }
    .timeline-item { display: flex; gap: 16px; margin-bottom: 20px; }
    .timeline-step { width: 32px; height: 32px; border: 1px solid rgba(0,229,255,0.3); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #00E5FF; flex-shrink: 0; }
    .timeline-text { font-size: 14px; color: rgba(240,242,245,0.7); }
    .timeline-text strong { color: #F0F2F5; }
    .footer { padding: 24px 40px; border-top: 1px solid rgba(0,229,255,0.08); font-size: 11px; color: rgba(240,242,245,0.3); letter-spacing: 0.05em; }
    .footer a { color: rgba(0,229,255,0.5); text-decoration: none; }
    .divider { height: 1px; background: rgba(0,229,255,0.08); margin: 24px 0; }
  </style>
`;

const emailHeader = `
  <div class="header">
    <div class="logo-text">JaxonGlobal</div>
    <div class="tagline">Apex Operator Division</div>
  </div>
  <div class="accent-bar"></div>
`;

const emailFooter = `
  <div class="footer">
    <p>JaxonGlobal — Miami, FL</p>
    <p><a href="https://jaxonglobal.com">jaxonglobal.com</a> · <a href="mailto:contact@jaxonglobal.com">contact@jaxonglobal.com</a></p>
    <p style="margin-top: 8px;">This email was sent because you submitted a brief on jaxonglobal.com.</p>
  </div>
`;

// ─── HOT LEAD ──────────────────────────────────────────────────
export function getHotLeadEmail(name: string, serviceInterest: string): { subject: string; html: string } {
  return {
    subject: `Priority Flagged — ${name}, an operator is assigned.`,
    html: `
      <!DOCTYPE html><html><head>${BRAND_STYLES}</head><body>
        <div class="container">
          ${emailHeader}
          <div class="body">
            <p class="label">// Priority Protocol Activated</p>
            <h2><span class="gold">You've Been Flagged</span> as a Priority Operator.</h2>
            <p>${name}, your brief signals exactly the kind of operation we build for — <strong>${serviceInterest || 'autonomous systems'}</strong> at the highest level.</p>
            <p>We don't say this often: <strong class="cyan">your project has been escalated.</strong> A senior operator is reviewing your submission right now. Not tomorrow. Not next week. Right now.</p>
            
            <div class="divider"></div>
            
            <p class="label">// What Happens Next</p>
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="48" valign="top" style="padding: 0 16px 16px 0;">
                  <div style="width:32px; height:32px; border:1px solid rgba(0,229,255,0.3); text-align:center; line-height:32px; font-size:12px; font-weight:700; color:#00E5FF;">01</div>
                </td>
                <td valign="top" style="padding-bottom: 16px; font-size:14px; color:rgba(240,242,245,0.7);">
                  <strong style="color:#F0F2F5;">Tactical Assessment</strong><br/>Your brief is being analyzed for scope, timeline, and resource allocation.
                </td>
              </tr>
              <tr>
                <td width="48" valign="top" style="padding: 0 16px 16px 0;">
                  <div style="width:32px; height:32px; border:1px solid rgba(0,229,255,0.3); text-align:center; line-height:32px; font-size:12px; font-weight:700; color:#00E5FF;">02</div>
                </td>
                <td valign="top" style="padding-bottom: 16px; font-size:14px; color:rgba(240,242,245,0.7);">
                  <strong style="color:#F0F2F5;">Direct Contact</strong><br/>A senior operator will reach out within <strong style="color:#D4941A;">12 hours</strong> with a preliminary strategy.
                </td>
              </tr>
              <tr>
                <td width="48" valign="top" style="padding: 0 16px 0 0;">
                  <div style="width:32px; height:32px; border:1px solid rgba(0,229,255,0.3); text-align:center; line-height:32px; font-size:12px; font-weight:700; color:#00E5FF;">03</div>
                </td>
                <td valign="top" style="font-size:14px; color:rgba(240,242,245,0.7);">
                  <strong style="color:#F0F2F5;">Deployment Brief</strong><br/>If there's a fit, we deliver a custom operation plan — not a generic proposal.
                </td>
              </tr>
            </table>

            <a href="https://jaxonglobal.com" class="cta-btn">Explore Our Operations →</a>
            
            <p style="font-size: 13px; color: rgba(240,242,245,0.4);">Apex Operators don't wait. Neither should you.</p>
          </div>
          ${emailFooter}
        </div>
      </body></html>
    `,
  };
}

// ─── WARM LEAD ─────────────────────────────────────────────────
export function getWarmLeadEmail(name: string, serviceInterest: string): { subject: string; html: string } {
  return {
    subject: `Brief Received — Your tactical assessment is underway, ${name}.`,
    html: `
      <!DOCTYPE html><html><head>${BRAND_STYLES}</head><body>
        <div class="container">
          ${emailHeader}
          <div class="body">
            <p class="label">// Transmission Confirmed</p>
            <h2>Your Brief Is <span class="cyan">Under Review.</span></h2>
            <p>${name}, thank you for reaching out regarding <strong>${serviceInterest || 'our services'}</strong>. Your submission has been received and is being reviewed by our operations team.</p>
            <p>JaxonGlobal doesn't do cookie-cutter consultations. Every brief gets a <strong>custom tactical assessment</strong> — we identify the gaps, model the outcomes, and present a clear path to dominance.</p>
            
            <div class="divider"></div>
            
            <p class="label">// What Happens Next</p>
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="48" valign="top" style="padding: 0 16px 16px 0;">
                  <div style="width:32px; height:32px; border:1px solid rgba(0,229,255,0.3); text-align:center; line-height:32px; font-size:12px; font-weight:700; color:#00E5FF;">01</div>
                </td>
                <td valign="top" style="padding-bottom: 16px; font-size:14px; color:rgba(240,242,245,0.7);">
                  <strong style="color:#F0F2F5;">Review & Analysis</strong><br/>A real operator reads every word of your brief. No bots.
                </td>
              </tr>
              <tr>
                <td width="48" valign="top" style="padding: 0 16px 16px 0;">
                  <div style="width:32px; height:32px; border:1px solid rgba(0,229,255,0.3); text-align:center; line-height:32px; font-size:12px; font-weight:700; color:#00E5FF;">02</div>
                </td>
                <td valign="top" style="padding-bottom: 16px; font-size:14px; color:rgba(240,242,245,0.7);">
                  <strong style="color:#F0F2F5;">Response Within 24 Hours</strong><br/>We'll send you a personalized assessment of your needs and recommended approach.
                </td>
              </tr>
              <tr>
                <td width="48" valign="top" style="padding: 0 16px 0 0;">
                  <div style="width:32px; height:32px; border:1px solid rgba(0,229,255,0.3); text-align:center; line-height:32px; font-size:12px; font-weight:700; color:#00E5FF;">03</div>
                </td>
                <td valign="top" style="font-size:14px; color:rgba(240,242,245,0.7);">
                  <strong style="color:#F0F2F5;">Strategy Session</strong><br/>If there's alignment, we schedule a focused strategy call.
                </td>
              </tr>
            </table>

            <a href="https://jaxonglobal.com/blog" class="cta-btn">Read Our Latest Intel →</a>
          </div>
          ${emailFooter}
        </div>
      </body></html>
    `,
  };
}

// ─── COLD LEAD ─────────────────────────────────────────────────
export function getColdLeadEmail(name: string, serviceInterest: string): { subject: string; html: string } {
  return {
    subject: `Thank you for contacting JaxonGlobal, ${name}.`,
    html: `
      <!DOCTYPE html><html><head>${BRAND_STYLES}</head><body>
        <div class="container">
          ${emailHeader}
          <div class="body">
            <p class="label">// Transmission Received</p>
            <h2>We've Got <span class="cyan">Your Brief.</span></h2>
            <p>Hello ${name}, thank you for your interest in JaxonGlobal${serviceInterest ? ` and our <strong>${serviceInterest}</strong> capabilities` : ''}.</p>
            <p>Our team will review your submission and follow up if there's a potential fit. In the meantime, explore what we're building:</p>
            
            <div class="divider"></div>
            
            <a href="https://jaxonglobal.com/services" class="cta-btn">View Our Operations →</a>
            
            <p style="font-size: 13px; color: rgba(240,242,245,0.4);">JaxonGlobal — Building autonomous machines that conquer verticals.</p>
          </div>
          ${emailFooter}
        </div>
      </body></html>
    `,
  };
}

// ─── Admin Internal Notification ───────────────────────────────
export function getAdminNotificationEmail(
  name: string,
  email: string,
  serviceInterest: string,
  message: string,
  leadScore: string,
  insights: string
): { subject: string; html: string } {
  const scoreColor = leadScore === 'hot' ? '#ef4444' : leadScore === 'warm' ? '#f59e0b' : '#6b7280';
  const scoreLabel = leadScore.toUpperCase();

  return {
    subject: `[${scoreLabel}] New Lead: ${name} — ${serviceInterest || 'General'}`,
    html: `
      <!DOCTYPE html><html><head>${BRAND_STYLES}</head><body>
        <div class="container">
          ${emailHeader}
          <div class="body">
            <p class="label">// Inbound Lead Report</p>
            <h2 style="margin-bottom: 24px;">New <span style="color: ${scoreColor};">${scoreLabel}</span> Lead</h2>
            
            <table width="100%" cellpadding="8" cellspacing="0" border="0" style="font-size: 14px;">
              <tr><td style="color:rgba(0,229,255,0.6); width:120px;">Name</td><td style="color:#F0F2F5; font-weight:700;">${name}</td></tr>
              <tr><td style="color:rgba(0,229,255,0.6);">Email</td><td style="color:#F0F2F5;">${email}</td></tr>
              <tr><td style="color:rgba(0,229,255,0.6);">Service</td><td style="color:#F0F2F5;">${serviceInterest || 'Not specified'}</td></tr>
              <tr><td style="color:rgba(0,229,255,0.6);">AI Score</td><td style="color:${scoreColor}; font-weight:800;">${scoreLabel}</td></tr>
            </table>
            
            <div class="divider"></div>
            
            <p class="label">// Their Message</p>
            <p style="background: rgba(0,229,255,0.04); border-left: 2px solid rgba(0,229,255,0.3); padding: 16px; font-style: italic;">${message}</p>
            
            ${insights ? `
              <div class="divider"></div>
              <p class="label">// AI Insights</p>
              <p style="font-size: 13px; color: rgba(240,242,245,0.6);">${insights}</p>
            ` : ''}
          </div>
          ${emailFooter}
        </div>
      </body></html>
    `,
  };
}

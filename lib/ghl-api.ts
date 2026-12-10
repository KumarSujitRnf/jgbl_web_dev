// GoHighLevel API Integration - JaxonGlobal Residency
// Adapted from Breez reference

const GHL_API_BASE = 'https://services.leadconnectorhq.com';
const API_TOKEN = process.env.GHL_API_TOKEN;

export interface GHLContact {
  id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  tags?: string[];
  customFields?: Record<string, any>;
}

export interface CreateGHLContactPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  tags?: string[];
  customFields?: Array<{ key: string; value: any }>;
}

export interface UpdateGHLContactPayload extends CreateGHLContactPayload {
  id: string;
}

// Get single GHL contact by ID
export async function getGHLContact(contactId: string): Promise<GHLContact | null> {
  if (!API_TOKEN) return null;
  try {
    const response = await fetch(`${GHL_API_BASE}/contacts/${contactId}`, {
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
        'Version': '2021-07-28'
      }
    });

    if (!response.ok) return null;
    const data = await response.json();
    return data.contact || null;
  } catch (error) {
    console.error('Error fetching GHL contact:', error);
    return null;
  }
}

// Create new contact in GHL
export async function createGHLContact(payload: CreateGHLContactPayload): Promise<GHLContact | null> {
  if (!API_TOKEN) return null;
  try {
    const response = await fetch(`${GHL_API_BASE}/contacts/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
        'Version': '2021-07-28'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      console.error('GHL Create Contact Error:', response.status, await response.text());
      return null;
    }

    const data = await response.json();
    return data.contact || null;
  } catch (error) {
    console.error('Error creating GHL contact:', error);
    return null;
  }
}

// Update existing contact in GHL
export async function updateGHLContact(payload: UpdateGHLContactPayload): Promise<GHLContact | null> {
  if (!API_TOKEN) return null;
  try {
    const { id, ...updateData } = payload;
    const response = await fetch(`${GHL_API_BASE}/contacts/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
        'Version': '2021-07-28'
      },
      body: JSON.stringify(updateData)
    });

    if (!response.ok) {
      console.error('GHL Update Contact Error:', response.status, await response.text());
      return null;
    }

    const data = await response.json();
    return data.contact || null;
  } catch (error) {
    console.error('Error updating GHL contact:', error);
    return null;
  }
}

// Sync or create contact and return GHL contact ID
export async function syncOrCreateGHLContact(
  contactData: CreateGHLContactPayload
): Promise<string | null> {
  if (!API_TOKEN || !contactData.email) return null;
  try {
    // Try to find contact by email
    const response = await fetch(
      `${GHL_API_BASE}/contacts/search?email=${encodeURIComponent(contactData.email)}`,
      {
        headers: {
          'Authorization': `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json',
          'Version': '2021-07-28'
        }
      }
    );

    if (response.ok) {
      const data = await response.json();
      if (data.contacts && data.contacts.length > 0) {
        const existingContact = data.contacts[0];
        // Update existing contact
        const updated = await updateGHLContact({ id: existingContact.id, ...contactData });
        return updated?.id || existingContact.id;
      }
    }

    // Create new contact
    const newContact = await createGHLContact(contactData);
    return newContact?.id || null;
  } catch (error) {
    console.error('Error syncing/creating GHL contact:', error);
    return null;
  }
}

export interface SendGHLEmailPayload {
  contactId: string;
  subject: string;
  htmlBody: string;
  fromName?: string;
  fromEmail?: string;
}

// Send email via GHL Conversations API
export async function sendGHLEmail(payload: SendGHLEmailPayload) {
  if (!API_TOKEN) return { success: false, error: 'No GHL API Token' };
  try {
    const response = await fetch(`${GHL_API_BASE}/conversations/messages/email`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
        'Version': '2021-07-28'
      },
      body: JSON.stringify({
        contactId: payload.contactId,
        subject: payload.subject,
        html: payload.htmlBody,
        fromName: payload.fromName || 'JaxonGlobal',
        from: payload.fromEmail || 'noreply@jaxonglobal.com'
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return { success: false, error: errorText };
    }

    return { success: true };
  } catch (error) {
    console.error('Error sending GHL email:', error);
    return { success: false, error: 'Network error' };
  }
}

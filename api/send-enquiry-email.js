function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildEnquiryHtml(data) {
  const fullName = escapeHtml(data.fullName)
  const phone = escapeHtml(data.phone)
  const email = escapeHtml(data.email)
  const eventType = escapeHtml(data.eventType)
  const eventPackage = escapeHtml(data.eventPackage || 'Not specified')
  const eventDate = escapeHtml(data.eventDate || 'Not specified')
  const eventLocation = escapeHtml(data.eventLocation || 'Not specified')
  const guestCount = escapeHtml(data.guestCount || 'Not specified')
  const message = escapeHtml(data.message).replace(/\n/g, '<br />')
  const cleanPhone = String(data.phone || '').replace(/\D/g, '')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Event Enquiry — Karma Enterprise</title>
</head>
<body style="margin:0;padding:0;background-color:#0A0A0F;font-family:'Helvetica Neue',Arial,sans-serif;color:#FAFAF8;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0A0A0F;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#16161E;border:1px solid rgba(201,168,76,0.35);border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0A0A0F 0%,#1B1811 100%);padding:32px 32px 24px;border-bottom:1px solid rgba(201,168,76,0.28);text-align:center;">
              <div style="display:inline-block;padding:6px 14px;border:1px solid rgba(201,168,76,0.45);border-radius:999px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C9A84C;margin-bottom:14px;">
                New Event Enquiry
              </div>
              <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:500;color:#FAFAF8;letter-spacing:0.5px;">
                Karma Enterprise
              </h1>
              <p style="margin:6px 0 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C9A84C;">
                Event Planning, Decoration, Catering Services and More
              </p>
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:28px 32px 12px;">
              <p style="margin:0;font-size:15px;line-height:1.6;color:#E8E4DC;">
                You have received a new event enquiry from <strong style="color:#FFFFFF;">${fullName}</strong>. Here are the full details:
              </p>
            </td>
          </tr>

          <!-- Details Table -->
          <tr>
            <td style="padding:12px 32px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background-color:#111118;border:1px solid rgba(255,255,255,0.08);border-radius:8px;">
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;width:38%;">Client Name</td>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:#FFFFFF;font-weight:500;">${fullName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;">Phone</td>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;"><a href="tel:${phone}" style="color:#FAFAF8;text-decoration:none;">${phone}</a></td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;">Email</td>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;"><a href="mailto:${email}" style="color:#E0C068;text-decoration:none;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;">Event Type</td>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:#FAFAF8;">${eventType}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;">Event Package</td>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:#E0C068;font-weight:600;">${eventPackage}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;">Preferred Date</td>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:#FAFAF8;">${eventDate}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;">Location</td>
                  <td style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:#FAFAF8;">${eventLocation}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#C9A84C;">Estimated Guests</td>
                  <td style="padding:12px 16px;font-size:14px;color:#FAFAF8;">${guestCount}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Client Message -->
          <tr>
            <td style="padding:0 32px 28px;">
              <div style="background-color:#111118;border-left:3px solid #C9A84C;padding:18px 20px;border-radius:0 8px 8px 0;">
                <div style="font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#C9A84C;margin-bottom:8px;">
                  Client Message
                </div>
                <p style="margin:0;font-size:14px;line-height:1.7;color:#E8E4DC;">
                  ${message}
                </p>
              </div>
            </td>
          </tr>

          <!-- Quick Action Buttons -->
          <tr>
            <td style="padding:0 32px 32px;" align="center">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding:0 6px;">
                    <a href="mailto:${email}?subject=${encodeURIComponent(`Re: Your ${data.eventType || 'Event'} Enquiry — Karma Enterprise`)}"
                       style="display:inline-block;padding:12px 22px;background-color:#C9A84C;color:#0A0A0F;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;text-decoration:none;border-radius:6px;">
                      Reply via Email
                    </a>
                  </td>
                  ${cleanPhone ? `
                  <td style="padding:0 6px;">
                    <a href="https://wa.me/${cleanPhone}"
                       style="display:inline-block;padding:11px 22px;background-color:transparent;border:1px solid #C9A84C;color:#C9A84C;font-size:12px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;text-decoration:none;border-radius:6px;">
                      Chat on WhatsApp
                    </a>
                  </td>` : ''}
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#0D0D13;padding:18px 32px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
              <p style="margin:0;font-size:12px;color:#989690;">
                Sent automatically from the Karma Enterprise website enquiry form.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function cleanEnv(val) {
  return String(val || '').trim().replace(/^["']|["']$/g, '')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' })
    }
  }
  body = body || {}

  const { fullName, phone, email, eventType, message } = body
  if (!fullName || !phone || !email || !eventType || !message) {
    return res.status(400).json({ error: 'Missing required enquiry fields' })
  }

  const apiKey = cleanEnv(process.env.RESEND_API_KEY)
  if (!apiKey) {
    return res.status(500).json({ error: 'RESEND_API_KEY not configured on server' })
  }

  const toEmail = (cleanEnv(process.env.ADMIN_NOTIFICATION_EMAIL) || 'karmaabubakar00@gmail.com').toLowerCase()
  let fromEmail = cleanEnv(process.env.RESEND_FROM_EMAIL) || 'Karma Enterprise <onboarding@resend.dev>'
  if (/@(gmail|yahoo|outlook|hotmail)\./i.test(fromEmail)) {
    fromEmail = 'Karma Enterprise <onboarding@resend.dev>'
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New ${eventType} Enquiry from ${fullName}${body.eventPackage ? ` (${body.eventPackage})` : ''}`,
        html: buildEnquiryHtml(body),
      }),
    })

    const result = await response.json()
    if (!response.ok) {
      return res.status(502).json({ error: result?.message || 'Resend rejected the email request' })
    }

    return res.status(200).json({ sent: true, id: result.id })
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Unexpected email delivery error' })
  }
}

import { NextResponse } from 'next/server'
import { Resend } from 'resend'

import { allow, bucketFor } from '@/lib/store'

export const dynamic = 'force-dynamic'

const MAX_NAME = 100
const MAX_EMAIL = 254
const MAX_TOPIC = 60
const MAX_MESSAGE = 4000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/** Collapse control chars / newlines from single-line header fields (name, email, topic). */
function singleLine(value: string, max: number): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max)
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const { name, email, message, topic, website } = body as Record<string, unknown>

  // Honeypot: return 200 silently so bots do not learn to bypass it
  if (typeof website === 'string' && website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  if (typeof name !== 'string' || !singleLine(name, MAX_NAME)) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 })
  }
  const cleanName = singleLine(name, MAX_NAME)

  if (typeof email !== 'string') {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }
  const cleanEmail = singleLine(email, MAX_EMAIL)
  if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  if (typeof message !== 'string' || !message.trim()) {
    return NextResponse.json({ error: 'Please write a short message.' }, { status: 400 })
  }
  const cleanMessage = message.trim().slice(0, MAX_MESSAGE)

  const cleanTopic = typeof topic === 'string' ? singleLine(topic, MAX_TOPIC) : ''

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
  if (!(await allow(`contact:${await bucketFor(ip)}`, 3, 60))) {
    return NextResponse.json(
      { error: 'Too many messages sent. Please wait a minute or email me directly.' },
      { status: 429 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.error('api/contact: RESEND_API_KEY is not configured')
    return NextResponse.json(
      { error: 'Email service is temporarily unavailable. Please reach out via email directly.' },
      { status: 500 },
    )
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'tusharsingh.sde@gmail.com'
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'Tushar Portfolio <onboarding@resend.dev>'
  const subject = `[Portfolio${cleanTopic ? ` · ${cleanTopic}` : ''}] New message from ${cleanName}`

  const textLines = [
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    ...(cleanTopic ? [`Topic: ${cleanTopic}`] : []),
    '',
    cleanMessage,
  ].join('\n')

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #161616; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; font-size: 18px; border-bottom: 2px solid #facc00; padding-bottom: 8px; display: inline-block;">
        New Portfolio Message
      </h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 12px 6px 0; color: #555; width: 90px;"><strong>Name</strong></td>
          <td style="padding: 6px 0;">${escapeHtml(cleanName)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 12px 6px 0; color: #555;"><strong>Email</strong></td>
          <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #161616;">${escapeHtml(cleanEmail)}</a></td>
        </tr>
        ${
          cleanTopic
            ? `<tr>
          <td style="padding: 6px 12px 6px 0; color: #555;"><strong>Topic</strong></td>
          <td style="padding: 6px 0;"><span style="background: #facc00; color: #161616; padding: 2px 8px; border-radius: 6px; font-weight: 600; font-size: 12px;">${escapeHtml(cleanTopic)}</span></td>
        </tr>`
            : ''
        }
      </table>
      <div style="background: #f7f5ee; border: 1.5px solid #161616; border-radius: 10px; padding: 16px; white-space: pre-wrap; font-size: 15px;">${escapeHtml(cleanMessage)}</div>
    </div>
  `.trim()

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: cleanEmail,
      subject,
      html,
      text: textLines,
    })

    if (error) {
      console.error('api/contact: Resend rejected email', error.name)
      return NextResponse.json(
        { error: 'Could not deliver message right now. Please try emailing directly.' },
        { status: 500 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('api/contact: unexpected send failure', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json(
      { error: 'Could not deliver message right now. Please try emailing directly.' },
      { status: 500 },
    )
  }
}

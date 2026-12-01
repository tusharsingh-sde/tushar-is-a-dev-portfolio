'use client'

import { useId, useState, type FormEvent } from 'react'

const TOPICS = [
  'Internship / Role',
  'Collaborate on a Project',
  'Open Source',
  'Just saying hi',
] as const

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm({ email }: { email: string }) {
  const headingId = useId()
  const topicLabelId = useId()
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()
  const honeypotId = useId()

  const [topic, setTopic] = useState<string>('')
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const toggleTopic = (value: string) => {
    setTopic((prev) => (prev === value ? '' : value))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          topic: topic || undefined,
          website,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }

      if (!res.ok || !data.ok) {
        setStatus('error')
        setErrorMsg(data.error || 'Something went wrong. Please try emailing directly.')
        return
      }

      setStatus('sent')
      setName('')
      setSenderEmail('')
      setMessage('')
      setTopic('')
      setWebsite('')
    } catch {
      setStatus('error')
      setErrorMsg('Network error while sending. Please try emailing directly.')
    }
  }

  return (
    <div className="contact-card reveal">
      <div className="contact-card__head">
        <h3 id={headingId}>Drop a message</h3>
        <p className="contact-card__sub">
          Mail me directly at <b>{email}</b> or shoot it right here.
        </p>
      </div>

      <form className="contact-form" onSubmit={onSubmit} aria-labelledby={headingId}>
        {/* Off-screen anti-spam honeypot */}
        <div className="contact-hp" aria-hidden="true">
          <label htmlFor={honeypotId}>Website</label>
          <input
            id={honeypotId}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="contact-field">
          <span className="contact-field__label" id={topicLabelId}>
            QUICK TOPIC
          </span>
          <div className="contact-topics" role="group" aria-labelledby={topicLabelId}>
            {TOPICS.map((item) => {
              const active = topic === item
              return (
                <button
                  key={item}
                  type="button"
                  className={`contact-topic${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => toggleTopic(item)}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        <div className="contact-row">
          <div className="contact-field">
            <label className="contact-field__label" htmlFor={nameId}>
              FULL NAME
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              className="contact-input"
              placeholder="Your name"
              autoComplete="name"
              maxLength={100}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="contact-field">
            <label className="contact-field__label" htmlFor={emailId}>
              EMAIL ADDRESS
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              className="contact-input"
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={254}
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="contact-field">
          <label className="contact-field__label" htmlFor={messageId}>
            YOUR MESSAGE
          </label>
          <textarea
            id={messageId}
            name="message"
            className="contact-input contact-textarea"
            placeholder="Tell me what you're building, the role you have in mind, or just say hi..."
            rows={4}
            maxLength={4000}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <p className="contact-note">
          No ghosting. Goes straight to my inbox and I&apos;ll get back to you.
        </p>

        <button type="submit" className="contact-submit" disabled={status === 'sending'}>
          <span>{status === 'sending' ? 'Sending...' : 'Send message'}</span>
          {status !== 'sending' ? <span aria-hidden>→</span> : null}
        </button>

        {status === 'sent' ? (
          <p className="contact-feedback contact-feedback--ok" role="status">
            Message sent! I&apos;ll get back to you soon.
          </p>
        ) : null}

        {status === 'error' ? (
          <p className="contact-feedback contact-feedback--err" role="alert">
            {errorMsg}
          </p>
        ) : null}
      </form>
    </div>
  )
}

'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'

export function CloserEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const onCopy = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (!navigator.clipboard?.writeText) return
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback to native mailto: navigation if clipboard permission is blocked
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="closer__mail-wrap">
      <a className="closer__mail" href={`mailto:${email}`} onClick={onCopy}>
        {email}
      </a>
      <span className={`closer__copied${copied ? ' is-shown' : ''}`} role="status" aria-live="polite">
        {copied ? 'Copied!' : ''}
      </span>
    </div>
  )
}

import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'

/*
 * Body/UI and monospace fonts scoped strictly to `.site` routes (`/`, `/work`, `/colophon`,
 * `/agents`, error pages). Kept out of the root layout so `/canvas`, `/edit`, and `/lab` (along
 * with check:lab's <=3 font family limit) remain untouched. Both are variable Google Fonts
 * self-hosted at build time in a single woff2 each, with swap and default fallback metrics.
 */
export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-site-sans',
})

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-site-mono',
})

export const siteFontVars = `${plusJakartaSans.variable} ${jetbrainsMono.variable}`

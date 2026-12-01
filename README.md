# tushar-is-a-dev-portfolio

Tushar Singh's portfolio: a scrolling front page with project case studies, Resend contact form, and an optional infinite-canvas desktop (`SHOW_CANVAS_ENTRY`).

Design & interactive canvas shell inspired by [aahil-khan.xyz](https://aahil-khan.xyz).

## Building on this

The application shell is [MIT licensed](LICENSE) (see [NOTICE](NOTICE)). All personal data, résumé PDF, profile portrait, project write-ups, and screenshots belong to **Tushar Singh** (`tusharsingh.sde@gmail.com`).

## Running locally

Needs Node 22.6 or newer:

```bash
npm ci
cp .env.example .env.local   # Add RESEND_API_KEY= for the contact form
npm run dev                  # http://localhost:3000
```

## Verification

```bash
npm run typecheck
npm run lint
npm run content:check
npx next build --webpack
```

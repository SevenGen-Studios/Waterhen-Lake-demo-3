# Waterhen Lake First Nation — Concept 3

A member-first community portal concept created by SevenGen Studios. This independent demonstration is not an official Waterhen Lake First Nation website.

## What this concept demonstrates

- Community information search
- Priority notices and emergency status
- Common member tasks and service directory
- Calendar, deadlines and document centre
- Proposed authorized Facebook update connection
- Jobs, procurement and Nation-owned business information
- Public information support powered by [openband.ca](https://openband.ca)

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

## Cloudflare deployment

Build command:

```bash
npm run build
```

Deploy command:

```bash
npx wrangler deploy --config dist/server/wrangler.json
```

The site is built with Next.js, Vinext and Cloudflare Workers.

## Credits

Community portal concept by SevenGen Studios. Public-source information and representative placeholders require Nation review before official use.

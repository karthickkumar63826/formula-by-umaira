This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## WhatsApp confirmations

GoWhats is the preferred provider when `GOWHATS_API_KEY` is set. Create an API key in GoWhats with the `templates.send` permission and create and approve a template for each event in the GoWhats dashboard. Configure these server-only values:

```env
GOWHATS_API_KEY=gw_...
GOWHATS_TEMPLATE_LANGUAGE=en
GOWHATS_ENQUIRY_TEMPLATE_NAME=...
GOWHATS_REGISTRATION_TEMPLATE_NAME=...
GOWHATS_PAYMENT_SUCCESS_TEMPLATE_NAME=...
GOWHATS_MEETING_LINK_TEMPLATE_NAME=...
```

The templates must use positional body variables in this order:

- Enquiry: `Hi {{1}}, thanks for your enquiry regarding {{2}}. Our team will contact you shortly.`
- Registration received: `Hi {{1}}, we have received your registration for {{2}}. We will share the next steps shortly.`
- Successful payment: `Congratulations, {{1}}! Your payment of {{3}} for {{2}} was successful and your registration is confirmed.`
- Meeting link: `Hi {{1}}, here is the meeting link for {{2}}: {{3}}. We look forward to seeing you!`

The app sends these through GoWhats `POST /messages/send-template`. Phone numbers with 10 digits are treated as Indian numbers; other numbers must include their country code. If `GOWHATS_API_KEY` is absent, the existing Meta Cloud API integration remains available with these values:

```env
WHATSAPP_ACCESS_TOKEN=...
WHATSAPP_PHONE_NUMBER_ID=...
WHATSAPP_API_VERSION=...
WHATSAPP_ENQUIRY_TEMPLATE_NAME=...
WHATSAPP_REGISTRATION_TEMPLATE_NAME=...
WHATSAPP_PAYMENT_SUCCESS_TEMPLATE_NAME=...
WHATSAPP_MEETING_LINK_TEMPLATE_NAME=...
WHATSAPP_TEMPLATE_LANGUAGE=en_US
```

Use these body placeholders in the approved templates, in order:

- Enquiry: `Hi {{1}}, thanks for your enquiry regarding {{2}}. Our team will contact you shortly.`
- Registration received: `Hi {{1}}, we’ve received your registration for {{2}}. We’ll share the next steps with you shortly.`
- Successful payment: `Congratulations, {{1}}! Your payment of {{3}} for {{2}} was successful and your registration is confirmed.`
- Meeting link: `Hi {{1}}, here is the meeting link for {{2}}: {{3}}. We look forward to seeing you!`

The meeting link is sent from the webinar's Registrations page to all confirmed registrations. If template settings are missing or WhatsApp is unavailable, the underlying enquiry, registration, or payment is still saved; the message is skipped or logged as failed. Keep the access token out of client-side variables (for example, do not prefix it with `NEXT_PUBLIC_`).

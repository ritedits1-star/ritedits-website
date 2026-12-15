# RITEDITS Website

Minimal black, white, and gray Next.js starter for RITEDITS.

## Run locally
1. Install Node.js 20 or newer.
2. Extract this ZIP.
3. In this folder run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

## Deploy
Push the project to a GitHub repository, import it at https://vercel.com/new, and deploy.

## Domain
In Vercel Project Settings → Domains, add your GoDaddy domain. Copy the exact DNS records Vercel provides into GoDaddy DNS. Keep existing email-related DNS records.

## Before accepting real orders
This package is a starter design, not a finished production checkout. PayPal, Supabase authentication/database, private product storage, purchase verification, and secure download delivery still need configuration and implementation/testing. Do not advertise the site as accepting payments until a complete end-to-end test succeeds.

PayPal credentials belong only in private server environment variables. Never share the secret in chat or put it in browser code. Personal PayPal account eligibility for live merchant checkout should be confirmed with PayPal; a Business account may be required.

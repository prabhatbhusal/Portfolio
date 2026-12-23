# Contact delivery

The exported Next.js pages use a Cloudflare Pages Function at `/api/contact`.
The function sends plain-text enquiries through Resend. The visitor's address
is Reply-To; the recipient is configured on the server and cannot be changed
by a visitor. Failed requests preserve the form draft and offer direct email.

## Enable delivery

1. Verify a sending domain in Resend and create an API key with sending access.
2. In the existing Cloudflare Pages project's settings, configure
   `RESEND_API_KEY` as an encrypted secret, `CONTACT_FROM` as an address on the
   verified domain, and `CONTACT_TO` as your receiving inbox. Configure preview
   and production environments separately.
3. Deploy the repository with `npm run deploy`. Include the root `functions/`
   directory; uploading only `out/` through a static-file uploader omits the API.
4. Submit one enquiry yourself and confirm it reaches the inbox and Reply works.

For local preview, copy `.dev.vars.example` to `.dev.vars`, fill the values
locally, then use `npm run preview`. `npm run dev` serves only Next.js and does
not run Pages Functions. Missing configuration returns an error, never a false
success. No real email is sent by the automated tests.

The endpoint validates input, bounds request size, checks browser origin, and
rejects a honeypot. These do not stop scripted abuse: configure Cloudflare rate
limiting for POST `/api/contact` before promoting a public email endpoint.

References: [Pages Functions](https://developers.cloudflare.com/pages/functions/)
and [Resend email API](https://resend.com/docs/api-reference/emails/send-email).

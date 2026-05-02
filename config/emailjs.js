// config/emailjs.js
// ─────────────────────────────────────────────────────────────────────────────
// EMAILJS SETUP (free tier — 200 emails/month, no backend needed)
//
// STEP 1: Sign up at https://www.emailjs.com (free)
// STEP 2: Add an Email Service:
//         Dashboard → Email Services → Add New Service → Gmail
//         Connect your Gmail account → copy the SERVICE_ID
// STEP 3: Create an Email Template:
//         Dashboard → Email Templates → Create New Template
//         Set the template fields exactly like this:
//
//           To:       {{to_email}}
//           Subject:  {{subject}}
//           Content:  (HTML mode ON) → paste just: {{{html_body}}}
//                     (triple braces to render HTML unescaped)
//
//         Save → copy the TEMPLATE_ID
// STEP 4: Get your Public Key:
//         Dashboard → Account → General → Public Key → copy it
// STEP 5: Paste all three values below:
// ─────────────────────────────────────────────────────────────────────────────

export const EMAILJS_SERVICE_ID  = "service_m93uyfi";   // e.g. "service_abc123"
export const EMAILJS_TEMPLATE_ID = "template_l3wrpkr";  // e.g. "template_xyz456"
export const EMAILJS_PUBLIC_KEY  = "7Ph7FTBiQKigJJ2lq";   // e.g. "aBcDeFgHiJkLmNoP"

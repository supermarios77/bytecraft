// Server only: everything that goes through Resend. Nothing is stored here: the confirmation link carries the address, signed.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const day = 86_400_000;

export const signupOpen = () => Boolean(process.env.RESEND_API_KEY && process.env.NEWSLETTER_FROM);

const sign = (data: string) => createHmac("sha256", process.env.RESEND_API_KEY!).update(`confirm:${data}`).digest("base64url");

// The expiry is rounded to the day, so a repeated signup builds the same email and Resend sends it once.
export function confirmToken(email: string, now = Date.now()) {
  const data = `${Buffer.from(email).toString("base64url")}.${(Math.floor(now / day) + 3) * day}`;
  return `${data}.${sign(data)}`;
}

export function readToken(token: string, now = Date.now()) {
  const [address = "", expires = "", signature = ""] = token.split(".");
  const given = Buffer.from(signature);
  const wanted = Buffer.from(sign(`${address}.${expires}`));
  if (given.length !== wanted.length || !timingSafeEqual(given, wanted) || now > Number(expires)) return null;
  return Buffer.from(address, "base64url").toString();
}

async function resend(method: string, path: string, body: object, headers?: Record<string, string>) {
  try {
    const response = await fetch(`https://api.resend.com${path}`, {
      method,
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`Resend ${method} ${path.split("/")[1]}: ${response.status}`);
    return response.ok;
  } catch {
    return false;
  }
}

// The airmail envelope from the newsletter page. Tables and inline styles, because mail apps ignore most CSS.
// Only our own link goes in: never put anything a visitor typed into this HTML.
export function confirmationEmail(link: string) {
  const font = "font-family:'Hanken Grotesk',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
  const stripes = `<tr><td height="10" style="height:10px;font-size:0;line-height:0;background-color:#2443b8;background-image:repeating-linear-gradient(135deg,#d6382c 0 14px,#f5f8ff 14px 24px,#2443b8 24px 38px,#f5f8ff 38px 48px)">&nbsp;</td></tr>`;
  return {
    text: `Confirm that you want the bytecraft newsletter:\n\n${link}\n\nThe link works for two days. If you did not ask for this, ignore this email and nothing will happen.`,
    html: `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Confirm your subscription</title></head>
<body style="margin:0;padding:0;background:#c01f16">
<div style="display:none;max-height:0;overflow:hidden">One button and you are on the list. The link works for two days.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#c01f16"><tr><td align="center" style="padding:32px 16px;${font}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;background:#f5f8ff;color:#05070f;text-align:left">
${stripes}
<tr><td style="padding:32px 28px 36px">
<p style="margin:0;font-size:16px;font-weight:900">bytecraft</p>
<h1 style="margin:28px 0 0;font-size:40px;line-height:1;letter-spacing:-1.5px;font-weight:900">One more step.</h1>
<p style="margin:16px 0 0;font-size:17px;line-height:1.55">You asked for our newsletter: what shipped, what broke and what we’d do differently. Every two weeks.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px"><tr><td bgcolor="#05070f" style="border-radius:999px">
<a href="${link}" style="display:inline-block;padding:17px 32px;font-size:17px;font-weight:900;color:#f5f8ff;text-decoration:none">Confirm subscription</a>
</td></tr></table>
<p style="margin:28px 0 0;font-size:14px;line-height:1.55;color:#4a5266">The link works for two days. If you did not ask for this, ignore this email and nothing will happen.</p>
<p style="margin:16px 0 0;font-size:12px;line-height:1.55;color:#4a5266;word-break:break-all">Button not working? Copy this into your browser:<br><a href="${link}" style="color:#2443b8">${link}</a></p>
</td></tr>
${stripes}
</table>
</td></tr></table>
</body></html>`,
  };
}

// shortcut: one confirmation per address per day is the only limit; add a per-IP rate limit at the host before launch.
export function sendConfirmation(email: string) {
  const token = confirmToken(email);
  const link = `${process.env.SITE_URL ?? "https://bytecraft.cc"}/newsletter/confirm?token=${token}`;
  const message = { from: process.env.NEWSLETTER_FROM, to: email, subject: "Confirm your subscription", ...confirmationEmail(link) };
  // Keyed on the whole message: Resend refuses a reused key whose content changed.
  return resend("POST", "/emails", message, { "Idempotency-Key": `confirm/${createHash("sha256").update(JSON.stringify(message)).digest("hex")}` });
}

// Plain text on purpose: these are a stranger's words.
export function sendEnquiry(values: Record<string, string>) {
  const message = {
    from: process.env.NEWSLETTER_FROM,
    to: "support@bytecraft.cc",
    reply_to: values.email,
    subject: "Working together",
    text: `We are making: ${values.making}\n\nIt is for: ${values.for}\n\nWe are stuck on: ${values.stuck}\n\nReply to: ${values.email}`,
  };
  return resend("POST", "/emails", message, { "Idempotency-Key": `hire/${createHash("sha256").update(JSON.stringify(message)).digest("hex")}` });
}

export async function addSubscriber(email: string) {
  await resend("POST", "/contacts", { email, unsubscribed: false });
  // The update also resubscribes someone who left and has now confirmed again.
  return resend("PATCH", `/contacts/${encodeURIComponent(email)}`, { unsubscribed: false });
}

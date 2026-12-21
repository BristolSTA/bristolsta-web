"use server";

import { verifyTurnstile } from "nextjs-turnstile";

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 1500; // Discord caps a message at 2000 characters.

export type ContactResult = { ok: true } | { ok: false; error: string };

// CAPTCHA check and input validation must happen here at the same time
export async function sendContactMessage(input: {
  token: string;
  name: string;
  email: string;
  message: string;
}): Promise<ContactResult> {
  try {
    if (!(await verifyTurnstile(String(input.token ?? "")))) {
      return { ok: false, error: "captcha" };
    }
  } catch {
    return { ok: false, error: "captcha" };
  }

  const name = String(input.name ?? "").trim();
  const email = String(input.email ?? "").trim();
  const message = String(input.message ?? "").trim();

  if (
    !name ||
    !email ||
    !message ||
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    message.length > MAX_MESSAGE ||
    !/^[^\s@`]+@[^\s@`]+\.[^\s@`]+$/.test(email)
  ) {
    return { ok: false, error: "invalid" };
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("DISCORD_WEBHOOK_URL is not set");
    return { ok: false, error: "server" };
  }

  const content = `# New Website Message\nFrom: **${name}** (\`${email}\`) \n## Message\n>>> ${message}`;
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content,
      // Stop form messages from pinging @everyone, @here, roles or users.
      allowed_mentions: { parse: [] },
    }),
  });

  if (!res.ok) {
    console.error("Discord webhook failed", res.status);
    return { ok: false, error: "server" };
  }
  return { ok: true };
}

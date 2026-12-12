import { PERSONAL_EMAIL, CONTACT_EMAIL } from "../src/Constants";

// worker/index.ts (or src/worker.ts, whichever "main" in wrangler.jsonc points to)

const TO = PERSONAL_EMAIL;           // where you receive messages
const FROM = CONTACT_EMAIL;      // must be on your onboarded Email Sending domain

const json = (body: unknown, status = 200) => Response.json(body, { status });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact" && request.method === "POST") {
      let data: Record<string, unknown>;
      try {
        data = await request.json();
      } catch {
        return json({ ok: false, error: "Bad request" }, 400);
      }

      // Honeypot: real users never fill this hidden field, so pretend success to bots
      if (data.website) return json({ ok: true });

      const name = String(data.name ?? "").trim().slice(0, 100);
      const email = String(data.email ?? "").trim().slice(0, 200);
      const message = String(data.message ?? "").trim().slice(0, 5000);

      if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return json({ ok: false, error: "Invalid input" }, 400);
      }

      // Strip line breaks so visitors can't inject extra email headers via the subject
      const safeName = name.replace(/[\r\n]+/g, " ");

      try {
        await env.EMAIL.send({
          to: TO,
          from: FROM,
          replyTo: { email, name: safeName },
          subject: `Portfolio contact: ${safeName}`,
          text: `From: ${safeName} <${email}>\n\n${message}`,
        });
        return json({ ok: true });
      } catch (e: any) {
        console.error(e?.code, e?.message);
        return json({ ok: false, error: "Send failed" }, 500);
      }
    }

    // Static files are served by Cloudflare before this runs, so anything
    // that reaches here and isn't the API route is a 404.
    return new Response("Not found", { status: 404 });
  },
};
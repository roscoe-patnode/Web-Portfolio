import { PERSONAL_EMAIL, CONTACT_EMAIL } from "../src/Constants";

const TO = PERSONAL_EMAIL;
const FROM = CONTACT_EMAIL;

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
      const source = String(data.source);

      if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return json({ ok: false, error: "Invalid input" }, 400);
      }

      const token = typeof data.token === "string" ? data.token : "";
      if (!token) return json({ ok: false, error: "Captcha required" }, 400);

      const verify = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: token,
            remoteip: request.headers.get("CF-Connecting-IP") ?? "",
          }),
        }
      );
      const outcome = (await verify.json()) as { success: boolean };
      if (!outcome.success) {
        return json({ ok: false, error: "Captcha failed" }, 400);
      }
      
      // Strip line breaks so visitors can't inject extra email headers via the subject
      const safeName = name.replace(/[\r\n]+/g, " ");

      try {
        await env.EMAIL.send({
          to: TO,
          from: FROM,
          replyTo: { email, name: safeName },
          subject: `Portfolio contact: ${safeName}`,
          text: `From: ${safeName} <${email}>\nSource: ${source} \n\n${message}`,
        });
        return json({ ok: true });
      } catch (e: any) {
        console.error(e?.code, e?.message);
        return json({ ok: false, error: "Send failed" }, 500);
      }
    }

    return new Response("Not found", { status: 404 });
  },
};
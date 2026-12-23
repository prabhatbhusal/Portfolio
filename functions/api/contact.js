const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const reply = (status, body) => Response.json(body, { status, headers });

/** Cloudflare Pages endpoint. Provider credentials stay in server bindings. */
export async function onRequest({ request, env }) {
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { ...headers, Allow: "POST" } });
  }
  if (request.headers.get("Origin") !== new URL(request.url).origin) {
    return reply(403, { error: "Request not allowed." });
  }
  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
    return reply(415, { error: "Expected JSON." });
  }
  // Bound the stream itself; Content-Length is not trusted.
  const reader = request.body?.getReader();
  if (!reader) return reply(400, { error: "Missing message." });
  let size = 0;
  const chunks = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 24000) {
      await reader.cancel();
      return reply(413, { error: "Message too large." });
    }
    chunks.push(value);
  }
  let data;
  try {
    data = JSON.parse(await new Blob(chunks).text());
  } catch {
    return reply(400, { error: "Invalid message." });
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return reply(400, { error: "Invalid message." });
  if (data.website) return reply(400, { error: "Invalid message." });
  const valid = (key, max) => typeof data[key] === "string" && data[key].trim().length > 0 && data[key].length <= max;
  if (!valid("name", 120) || /[\r\n]/.test(data.name) || !valid("email", 254) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !valid("message", 5000)) {
    return reply(400, { error: "Check your name, email and message." });
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM || !env.CONTACT_TO) {
    return reply(503, { error: "Please use the email link for now." });
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        reply_to: data.email.trim(),
        subject: `Portfolio enquiry — ${data.name.trim()}`,
        text: `${data.message.trim()}\n\nFrom: ${data.name.trim()}\n${data.email.trim()}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return reply(502, { error: "Delivery unavailable. Please try email." });
    const result = await response.json();
    if (!result.id) return reply(502, { error: "Delivery was not confirmed." });
    return reply(200, { ok: true });
  } catch {
    return reply(502, { error: "Delivery unavailable. Please try email." });
  }
}

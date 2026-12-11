export async function onRequestPost(context) {
  const { request, env } = context;
  const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
  if (request.headers.get("origin") !== new URL(request.url).origin) return json({ message: "Solicitud no válida." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return json({ message: "Formato no válido." }, 415);
  if (env.PRIVACY_NOTICE_APPROVED !== "true" || !env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json({ message: "El formulario aún no está habilitado. Contáctanos por WhatsApp o correo." }, 503);
  }
  let data;
  try { data = await request.json(); } catch { return json({ message: "Datos no válidos." }, 400); }
  const clean = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : "";
  const name = clean(data.name, 100), email = clean(data.email, 254), phone = clean(data.phone, 30);
  const location = clean(data.location, 120), bill = clean(data.monthly_bill_mxn, 20);
  const interest = clean(data.interest, 30), message = clean(data.message, 2000);
  if (clean(data.website, 200)) return json({ ok: true });
  if (!name || !location || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || data.consent !== "yes") return json({ message: "Revisa los campos obligatorios y el consentimiento." }, 400);
  if (!["solar", "battery", "backup", "other"].includes(interest)) return json({ message: "Opción no válida." }, 400);
  const token = clean(data["cf-turnstile-response"], 2048);
  if (!token) return json({ message: "Completa la verificación de seguridad." }, 400);
  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: request.headers.get("CF-Connecting-IP") || "" })
  });
  const verdict = await verify.json();
  if (!verdict.success || verdict.hostname !== new URL(request.url).hostname) return json({ message: "No se pudo verificar la solicitud. Inténtalo nuevamente." }, 400);
  const text = [
    "Nueva solicitud web — NeXGen Solar", "", "Nombre: " + name, "Correo: " + email,
    "Teléfono: " + (phone || "No indicado"), "Localidad: " + location,
    "Recibo aproximado MXN: " + (bill || "No indicado"), "Interés: " + interest, "", "Mensaje:", message
  ].join("\n");
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { "authorization": "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email, subject: "Nueva solicitud solar — " + name, text })
  });
  if (!sent.ok) return json({ message: "No se pudo enviar el mensaje. Inténtalo más tarde." }, 502);
  return json({ ok: true });
}
export async function onRequest(context) {
  if (context.request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
  return onRequestPost(context);
}
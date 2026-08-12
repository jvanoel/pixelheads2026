const CONTACT_EMAIL = "enquiries@pixelheads.com";
const FROM_EMAIL = "enquiries@updates.pixelheads.com";

export async function POST(request: Request) {
  let payload: { name?: string; email?: string; idea?: string; company?: string };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, email, idea, company } = payload;

  // Honeypot field; real visitors never fill this in.
  if (company) return Response.json({ ok: true });

  if (!name?.trim() || !email?.trim() || !idea?.trim()) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // If delivery is not configured, the client falls back to a mailto draft.
    return Response.json({ error: "Email delivery not configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `Pixelheads <${FROM_EMAIL}>`,
      to: [CONTACT_EMAIL],
      reply_to: email.trim(),
      subject: `New enquiry from ${name.trim()}`,
      text: `${idea.trim()}\n\nFrom: ${name.trim()} <${email.trim()}>`,
    }),
  });

  if (!res.ok) {
    return Response.json({ error: "Delivery failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}

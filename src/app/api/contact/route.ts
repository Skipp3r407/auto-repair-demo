import { NextResponse } from "next/server";
import { site } from "@/lib/site";

type Body = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
};

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim();
  const phone = body.phone?.trim();
  const email = body.email?.trim();
  const service = body.service?.trim();
  const message = body.message?.trim();

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: "Name is required." }, { status: 400 });
  }
  if (!phone || phone.length < 7) {
    return NextResponse.json({ ok: false, error: "Phone is required." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Valid email is required." }, { status: 400 });
  }
  if (!message || message.length < 3) {
    return NextResponse.json({ ok: false, error: "Please add a short message." }, { status: 400 });
  }

  const composed = {
    to: site.email,
    subject: `Web inquiry from ${name}`,
    text: [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service needed: ${service ?? "—"}`,
      "",
      message ?? "",
    ].join("\n"),
  };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;

  if (apiKey && from) {
    try {
      const send = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [composed.to],
          subject: composed.subject,
          text: composed.text,
        }),
      });
      if (!send.ok) {
        const errText = await send.text();
        console.error("Resend error:", errText);
        return NextResponse.json({ ok: false, error: "Email delivery failed." }, { status: 502 });
      }
    } catch (e) {
      console.error(e);
      return NextResponse.json({ ok: false, error: "Email delivery failed." }, { status: 502 });
    }
  } else {
    if (process.env.NODE_ENV === "development") {
      console.info("[contact] Resend not configured — payload:", composed);
    }
  }

  return NextResponse.json({ ok: true });
}

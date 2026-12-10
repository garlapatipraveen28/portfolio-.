import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const { name = "", email = "", topic = "General Inquiry", message = "", companyFax = "" } = body;

    // Silent honeypot rejection for bots
    if (companyFax.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Received" }, { status: 200 });
    }

    const trimmedName = String(name).trim();
    const trimmedEmail = String(email).trim();
    const trimmedMessage = String(message).trim();

    if (trimmedName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (trimmedMessage.length < 10) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      topic: String(topic).trim(),
      message: trimmedMessage,
      receivedAt: new Date().toISOString(),
    };

    // Optional webhook relay if configured in production environment
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    return NextResponse.json(
      { ok: true, message: "Message received successfully.", timestamp: payload.receivedAt },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please try again." },
      { status: 400 }
    );
  }
}

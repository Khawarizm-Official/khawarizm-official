import type { IncomingMessage, ServerResponse } from "node:http";

type ApiRequest = IncomingMessage & {
  body?: unknown;
};
type ApiResponse = ServerResponse<IncomingMessage> & {
  statusCode: number;
};

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  preferredContact?: unknown;
  message?: unknown;
  website?: unknown;
};

function respond(res: ApiResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return respond(res, 405, { error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return respond(res, 503, {
      error: "Email delivery is not configured. Add RESEND_API_KEY in Vercel.",
    });
  }

  let payload: ContactPayload;
  try {
    const body = req.body;
    payload = (typeof body === "string" ? JSON.parse(body) : body) as ContactPayload;
    if (!payload || typeof payload !== "object") throw new Error("Invalid body");
  } catch {
    return respond(res, 400, { error: "Invalid request body." });
  }

  // Honeypot: silently accept bot submissions without sending email.
  if (text(payload.website, 200)) {
    return respond(res, 200, { ok: true });
  }

  const name = text(payload.name, 80);
  const email = text(payload.email, 120);
  const phone = text(payload.phone, 30);
  const service = text(payload.service, 80);
  const preferredContact = text(payload.preferredContact, 40);
  const message = text(payload.message, 3000);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return respond(res, 400, { error: "Please check the required fields." });
  }

  // Keep in step with CONTACT_SERVICE_OPTIONS in src/constants/contact.ts.
  const allowedServices = [
    "موقع إلكتروني",
    "نظام أو لوحة تحكم",
    "دمج الذكاء الاصطناعي",
    "أتمتة بالذكاء الاصطناعي",
    "مش متأكد، عايز أستشير",
    "استفسار عام",
    "شراكة أو تعاون",
    // still sent by tabs opened before this release
    "تطبيق",
    "AI Integrations",
    "AI Automations",
  ];
  const allowedPreferences = ["البريد الإلكتروني", "واتساب", "مكالمة هاتفية"];

  if (!allowedServices.includes(service) || !allowedPreferences.includes(preferredContact)) {
    return respond(res, 400, { error: "Invalid contact options." });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "لم يتم تقديمه");
  const safeService = escapeHtml(service);
  const safePreference = escapeHtml(preferredContact);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Khawarizm Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || "khawarizm.academy@gmail.com"],
        reply_to: email,
        subject: `رسالة جديدة من موقع خوارزم — ${name}`,
        html: `
          <div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.9;color:#0f1f45">
            <h2 style="color:#8a5c14">رسالة جديدة من نموذج التواصل</h2>
            <p><strong>الاسم:</strong> ${safeName}</p>
            <p><strong>البريد الإلكتروني:</strong> ${safeEmail}</p>
            <p><strong>رقم الهاتف:</strong> ${safePhone}</p>
            <p><strong>الخدمة المطلوبة:</strong> ${safeService}</p>
            <p><strong>وسيلة التواصل المفضلة:</strong> ${safePreference}</p>
            <hr style="border:0;border-top:1px solid #ebd9b0;margin:20px 0" />
            <p><strong>الرسالة:</strong></p>
            <p>${safeMessage}</p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      return respond(res, 502, { error: "Email provider could not deliver the message." });
    }

    return respond(res, 200, { ok: true });
  } catch {
    return respond(res, 502, { error: "Message delivery failed." });
  }
}

import { NextResponse } from "next/server";

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, contact, scope, budget, timeline, message } = body || {};

    if (!name || !contact || !message) {
      return NextResponse.json(
        { error: "Ism, kontakt va xabar maydonlarini to'ldiring." },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const adminId = process.env.TELEGRAM_ADMIN_ID || "2067464475";

    if (!token) {
      return NextResponse.json(
        { error: "Telegram bot token sozlanmagan (TELEGRAM_BOT_TOKEN)." },
        { status: 500 }
      );
    }

    const orderId = Date.now().toString(36).toUpperCase();

    const text = [
      `<b>YANGI ZAKAZ TUSHDI!</b>  <code>#${orderId}</code>`,
      ``,
      `<b>Ism / Familiya:</b> ${escapeHtml(name)}`,
      `<b>TG / Kontakt:</b> ${escapeHtml(contact)}`,
      `<b>Sayt turi / Yo'nalish:</b> ${escapeHtml(scope || "-")}`,
      `<b>Narxi / Byudjet:</b> ${escapeHtml(budget || "-")}`,
      `<b>Muddat:</b> ${escapeHtml(timeline || "-")}`,
      ``,
      `<b>Xabar:</b>`,
      escapeHtml(message),
    ].join("\n");

    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: adminId,
          text,
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "✅ Tasdiqlash",
                  callback_data: `approve:${orderId}`,
                },
                {
                  text: "❌ Rad etish",
                  callback_data: `reject:${orderId}`,
                },
              ],
            ],
          },
        }),
      }
    );

    const tgData = await tgRes.json();

    if (!tgRes.ok || !tgData.ok) {
      return NextResponse.json(
        { error: "Telegramga yuborishda xatolik yuz berdi." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, orderId });
  } catch {
    return NextResponse.json(
      { error: "Server xatosi yuz berdi." },
      { status: 500 }
    );
  }
}

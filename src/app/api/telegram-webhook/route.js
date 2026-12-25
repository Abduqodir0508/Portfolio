import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const adminId = String(process.env.TELEGRAM_ADMIN_ID || "2067464475");

    if (!token) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    const update = await request.json();

    // Handle /start command politely
    if (update.message?.text?.startsWith("/start")) {
      const chatId = update.message.chat.id;
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text:
            String(chatId) === adminId
              ? "Assalomu alaykum, Abduqodir! Saytdan kelgan barcha yangi zakazlar shu yerga tushadi. Tasdiqlash yoki rad etish tugmalari orqali boshqarishingiz mumkin."
              : "Salom! Buyurtma qoldirish uchun portfolio saytdagi Aloqa bo'limidan foydalaning.",
        }),
      });
      return NextResponse.json({ ok: true });
    }

    // Handle Approve / Reject inline buttons
    const callback = update.callback_query;
    if (callback) {
      const fromId = String(callback.from?.id || "");
      if (fromId !== adminId) {
        await fetch(
          `https://api.telegram.org/bot${token}/answerCallbackQuery`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              callback_query_id: callback.id,
              text: "Ruxsat yo'q.",
              show_alert: true,
            }),
          }
        );
        return NextResponse.json({ ok: true });
      }

      const [action, orderId] = String(callback.data || "").split(":");
      const isApproved = action === "approve";
      const statusLine = isApproved
        ? `\n\n<b>Holat:</b> ✅ TASDIQLANDI (#${orderId})`
        : `\n\n<b>Holat:</b> ❌ RAD ETILDI (#${orderId})`;

      const escapeHtml = (v) =>
        String(v || "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;");

      const originalText = escapeHtml(callback.message?.text || "");
      const updatedText = `${originalText}${statusLine}`;

      await fetch(`https://api.telegram.org/bot${token}/editMessageText`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: callback.message.chat.id,
          message_id: callback.message.message_id,
          text: updatedText,
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [] },
        }),
      });

      await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          callback_query_id: callback.id,
          text: isApproved
            ? `Zakaz #${orderId} tasdiqlandi!`
            : `Zakaz #${orderId} rad etildi.`,
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}

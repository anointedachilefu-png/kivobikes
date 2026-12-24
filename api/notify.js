export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const o = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});

    const text =
`NEW KIVOBIKES ORDER

Bike: ${o.bike || "-"}
Colour: ${o.colour || "-"}
Quantity: ${o.qty || "1"}
Total: ${o.total || "$100"}

Name: ${o.name || "-"}
WhatsApp: ${o.phone || "-"}
Email: ${o.email || "-"}
Country: ${o.country || "-"}
City: ${o.city || "-"}
Address: ${o.address || "-"}
Note: ${o.note || "-"}

kivobikes.com`;

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return res.status(500).json({ ok: false, error: "Telegram env missing" });
    }

    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: text })
    });

    const data = await tg.json();
    if (!data.ok) {
      return res.status(500).json({ ok: false, error: data.description || "Telegram failed" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: String(err) });
  }
}

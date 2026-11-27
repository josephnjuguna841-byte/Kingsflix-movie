
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

async function sendMessage(chatId, text, keyboard) {
  return fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: keyboard
    })
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("Kingsflix Bot is running");
  }

  if (!BOT_TOKEN) {
    return res.status(500).send("Bot token missing");
  }

  const update = req.body;
  const message = update.message;
  const callback = update.callback_query;

  const keyboard = {
    inline_keyboard: [
      [{ text: "🎬 Single Movies", callback_data: "single" }],
      [{ text: "📺 Series", callback_data: "series" }],
      [{ text: "🎨 Cartoons", callback_data: "cartoons" }],
      [{ text: "🎵 Music", callback_data: "music" }],
      [{ text: "📞 Contact Admin", callback_data: "admin" }]
    ]
  };

  if (message) {
    const chatId = message.chat.id;
    const command = message.text || "";

    if (command === "/start" || command === "/menu") {
      await sendMessage(
        chatId,
        "👑 Welcome to KINGSFLIX MOVIES!\n\nChoose what you want below.\n\n🎬 Movies available at KSh 10.",
        keyboard
      );
    }
  }

  if (callback) {
    const chatId = callback.message.chat.id;
    const data = callback.data;

    const replies = {
      single: "🎬 Single Movies\nPrice: KSh 10\nContact admin to order.",
      series: "📺 Series\nPart 1 is FREE. Other parts are KSh 10.",
      cartoons: "🎨 Cartoons\nContact admin for available cartoons.",
      music: "🎵 Music\n2 songs: KSh 5\nMix: KSh 10.",
      admin: "📞 Contact our admin for assistance."
    };

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ callback_query_id: callback.id })
    });

    await sendMessage(chatId, replies[data] || "Choose an option.", keyboard);
  }

  return res.status(200).send("OK");
}

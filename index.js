const { Telegraf } = require("telegraf");

const bot = new Telegraf("7733307546:AAHQnYlWKmhS_Bt8DLhTkQ2TTelRBupi0Lk");

bot.start((ctx) => {
  ctx.reply(
    `♟️ سلام خوش اومدی!
برای شروع بازی روی دکمه زیر بزن 👇`,
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🎮 شروع بازی شطرنج", url: "https://chessgram.ir" }]
        ]
      }
    }
  );
});


bot.launch();

console.log("Bot is running...");

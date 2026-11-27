# Kings Movie Telegram Bot

A starter Telegram bot designed to deploy on Vercel using a webhook.

## What it does

- `/start` and `/menu` show the Kings Movie menu.
- Menu buttons: Single Movies, Series, Cartoons, Music, Payment, Contact Admin.
- Payment instructions use M-PESA Send Money.
- Movie price defaults to KSh 10.
- It does **not** automatically deliver movies or verify M-PESA payments. The admin handles requests and confirms payments manually.

## 1. Create a GitHub repository

Create a repository named `kings-movie-bot`, then upload all files and folders from this project. Keep the `api` folder and put `webhook.js` inside it.

## 2. Import into Vercel

In Vercel, choose **Add New → Project**, import `kings-movie-bot`, and deploy.

## 3. Add Environment Variables in Vercel

Open Project → Settings → Environment Variables and add:

| Name | Value |
|---|---|
| `BOT_TOKEN` | Your token from BotFather |
| `ADMIN_USERNAME` | Your Telegram username without `@` |
| `MPESA_DETAILS` | Your M-PESA Send Money name/number and instructions |
| `MOVIE_PRICE` | `KSh 10` |
| `WEBHOOK_SECRET` | A private random string you create |

Do not put your bot token in the code or share it in screenshots. After adding variables, redeploy the project.

## 4. Set the Telegram webhook

After deployment, copy your Vercel domain, for example `https://YOUR-PROJECT.vercel.app`.

Open this URL in your browser, replacing the placeholders (URL-encode the values if needed):

`https://api.telegram.org/botYOUR_BOT_TOKEN/setWebhook?url=https://YOUR-PROJECT.vercel.app/api/webhook&secret_token=YOUR_WEBHOOK_SECRET`

Telegram should return `"ok": true`.

## 5. Test

Open your bot in Telegram and send `/start`.

## Important

- Never publish your bot token or webhook secret.
- If your token has been exposed, revoke it with BotFather and use the new token.
- This starter menu does not host, sell, or automatically send copyrighted files. Only distribute content you have the rights or permission to share.

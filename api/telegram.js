const TELEGRAM_SEND_MESSAGE_URL = 'https://api.telegram.org/bot';

const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const cleanField = (value = '') => String(value).trim().slice(0, 1000);

const parseBody = (body) => {
  if (!body) {
    return {};
  }

  if (typeof body === 'string') {
    return JSON.parse(body);
  }

  return body;
};

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    return response.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return response.status(500).json({
      ok: false,
      message: 'Telegram environment variables are missing',
    });
  }

  try {
    const body = parseBody(request.body);
    const name = cleanField(body.name);
    const phone = cleanField(body.phone);
    const comment = cleanField(body.comment);

    if (!name || !phone || !comment) {
      return response.status(400).json({
        ok: false,
        message: 'Name, phone and comment are required',
      });
    }

    const createdAt = new Intl.DateTimeFormat('ru-RU', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Europe/Minsk',
    }).format(new Date());

    const text = [
      '<b>Новая заявка с сайта Дом на Южной</b>',
      '',
      `<b>Имя:</b> ${escapeHtml(name)}`,
      `<b>Телефон:</b> ${escapeHtml(phone)}`,
      `<b>Комментарий:</b> ${escapeHtml(comment)}`,
      '',
      `<b>Дата:</b> ${escapeHtml(createdAt)}`,
    ].join('\n');

    const telegramResponse = await fetch(`${TELEGRAM_SEND_MESSAGE_URL}${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const telegramResult = await telegramResponse.json().catch(() => ({}));

    if (!telegramResponse.ok || !telegramResult.ok) {
      return response.status(502).json({
        ok: false,
        message: telegramResult.description || 'Telegram request failed',
      });
    }

    return response.status(200).json({ ok: true });
  } catch (error) {
    return response.status(500).json({
      ok: false,
      message: 'Unexpected server error',
    });
  }
}

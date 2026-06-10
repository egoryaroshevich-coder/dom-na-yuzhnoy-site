import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import telegramHandler from './api/telegram.js';

const readJsonBody = async (request) => {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString('utf8');
  return rawBody ? JSON.parse(rawBody) : {};
};

const telegramApiDevPlugin = () => ({
  name: 'telegram-api-dev',
  configureServer(server) {
    server.middlewares.use('/api/telegram', async (request, response) => {
      try {
        const body = request.method === 'POST' ? await readJsonBody(request) : {};

        await telegramHandler(
          {
            method: request.method,
            body,
          },
          {
            status(code) {
              response.statusCode = code;
              return this;
            },
            json(payload) {
              response.setHeader('Content-Type', 'application/json; charset=utf-8');
              response.end(JSON.stringify(payload));
              return this;
            },
          },
        );
      } catch (error) {
        response.statusCode = 500;
        response.setHeader('Content-Type', 'application/json; charset=utf-8');
        response.end(JSON.stringify({ ok: false, message: 'Local API error' }));
      }
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  Object.assign(process.env, env);

  return {
    plugins: [react(), telegramApiDevPlugin()],
  };
});

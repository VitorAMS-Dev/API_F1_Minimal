import { buildApp } from './app';

const PORT = Number(process.env.PORT) || 3001;

const app = buildApp();

app
  .listen({ port: PORT, host: '0.0.0.0' })
  .then(() => {
    console.log(`🏎️  F1 Minimal API rodando em http://localhost:${PORT}`);
  })
  .catch((error) => {
    app.log.error(error);
    process.exit(1);
  });

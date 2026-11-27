import { buildApp } from './app.ts';

const app = await buildApp();

try {
  await app.listen({ port: 8000 });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}

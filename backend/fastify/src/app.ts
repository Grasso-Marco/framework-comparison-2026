import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import scalar from '@scalar/fastify-api-reference';
import Fastify, { LogController } from 'fastify';
import { jsonSchemaTransform, serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { createDb, type Database } from './db/client.ts';
import { registerErrorHandlers } from './errors.ts';
import { taskRoutes } from './tasks/routes.ts';

declare module 'fastify' {
  interface FastifyInstance {
    db: Database;
  }
}

const frontendOrigins = [1, 2, 3, 4].map((n) => `http://localhost:300${n}`);

export async function buildApp() {
  // The logger stays on for startup and errors, the two lines per request are switched off
  const app = Fastify({
    logger: true,
    logController: new LogController({ disableRequestLogging: true }),
  });

  // Validation: Zod schemas on the routes are used to validate and to serialize
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  registerErrorHandlers(app);

  await app.register(cors, {
    origin: frontendOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  });

  // OpenAPI document generated from the route schemas, rendered by Scalar at /docs
  await app.register(swagger, {
    openapi: {
      info: { title: 'Tasks API (Fastify)', version: '1.0.0' },
      servers: [{ url: 'http://localhost:8000' }],
    },
    transform: jsonSchemaTransform,
  });
  await app.register(scalar, { routePrefix: '/docs' });

  // Dependency injection, Fastify style: decorate the instance, plugins read it
  app.decorate('db', createDb());

  await app.register(taskRoutes, { prefix: '/api/tasks' });

  return app;
}

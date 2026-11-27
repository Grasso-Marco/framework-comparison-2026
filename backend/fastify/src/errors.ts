import type { FastifyError, FastifyInstance } from 'fastify';
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod';

// Every error leaves the API in the same shape: { message, errors: [{ field, message }] }
export function registerErrorHandlers(app: FastifyInstance) {
  app.setNotFoundHandler((_request, reply) => {
    reply.code(404).send({ message: 'Route not found', errors: [] });
  });

  app.setErrorHandler((error: FastifyError, request, reply) => {
    if (hasZodFastifySchemaValidationErrors(error)) {
      // Invalid id in the URL is a malformed request (400), invalid body fields are 422
      if (error.validationContext !== 'body') {
        return reply.code(400).send({ message: 'Invalid task id', errors: [] });
      }
      const errors = error.validation.map((issue) => ({
        field: issue.instancePath.replace(/^\//, '').replaceAll('/', '.'),
        message: issue.message ?? 'Invalid value',
      }));
      return reply.code(422).send({ message: 'Validation failed', errors });
    }

    // Other client errors raised by Fastify itself (for example invalid JSON)
    const status = error.statusCode ?? 500;
    if (status < 500) {
      return reply.code(status).send({ message: error.message, errors: [] });
    }

    request.log.error(error);
    return reply.code(500).send({ message: 'Internal server error', errors: [] });
  });
}

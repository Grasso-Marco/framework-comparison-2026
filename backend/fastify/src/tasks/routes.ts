import { asc, eq } from 'drizzle-orm';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { tasks } from '../db/schema.ts';
import { errorSchema, taskInputSchema, taskParamsSchema, taskSchema, toRowValues } from './schemas.ts';

const taskNotFound = { message: 'Task not found', errors: [] };

// date_created is set here, never by the client. Format: 2026-11-27T09:30:00Z
const nowUtc = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

// Routing: a Fastify plugin. It is registered with the prefix /api/tasks (see app.ts).
export const taskRoutes: FastifyPluginAsyncZod = async (app) => {
  // Dependency injection, Fastify style: `app.db` is a decorator added in app.ts
  const { db } = app;

  // The path '' (not '/') keeps the URL at exactly /api/tasks
  app.get(
    '',
    {
      schema: {
        tags: ['tasks'],
        summary: 'List all tasks',
        response: { 200: z.array(taskSchema) },
      },
    },
    async () => db.select().from(tasks).orderBy(asc(tasks.id)),
  );

  app.get(
    '/:id',
    {
      schema: {
        tags: ['tasks'],
        summary: 'Get one task',
        params: taskParamsSchema,
        response: { 200: taskSchema, 400: errorSchema, 404: errorSchema },
      },
    },
    async (request, reply) => {
      const [task] = await db.select().from(tasks).where(eq(tasks.id, request.params.id));
      return task ?? reply.code(404).send(taskNotFound);
    },
  );

  app.post(
    '',
    {
      schema: {
        tags: ['tasks'],
        summary: 'Create a task',
        body: taskInputSchema,
        response: { 201: taskSchema, 400: errorSchema, 422: errorSchema },
      },
    },
    async (request, reply) => {
      const [created] = await db
        .insert(tasks)
        .values({ ...toRowValues(request.body), dateCreated: nowUtc() })
        .returning();
      return reply.code(201).send(created);
    },
  );

  app.put(
    '/:id',
    {
      schema: {
        tags: ['tasks'],
        summary: 'Update a task (replaces all editable fields)',
        params: taskParamsSchema,
        body: taskInputSchema,
        response: { 200: taskSchema, 400: errorSchema, 404: errorSchema, 422: errorSchema },
      },
    },
    async (request, reply) => {
      const [updated] = await db
        .update(tasks)
        .set(toRowValues(request.body))
        .where(eq(tasks.id, request.params.id))
        .returning();
      return updated ?? reply.code(404).send(taskNotFound);
    },
  );

  app.delete(
    '/:id',
    {
      schema: {
        tags: ['tasks'],
        summary: 'Delete a task',
        params: taskParamsSchema,
        response: { 204: z.undefined().describe('Deleted'), 400: errorSchema, 404: errorSchema },
      },
    },
    async (request, reply) => {
      const deleted = await db.delete(tasks).where(eq(tasks.id, request.params.id)).returning({ id: tasks.id });
      if (deleted.length === 0) return reply.code(404).send(taskNotFound);
      return reply.code(204).send();
    },
  );
};

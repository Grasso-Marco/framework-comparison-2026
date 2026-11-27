import { z } from 'zod';
import { priorities, statuses } from '../db/schema.ts';

// Validation: one Zod schema is the single source for runtime validation,
// TypeScript types and the OpenAPI document.

const optionalText = (label: string, max: number) =>
  z
    .string({ error: `${label} must be a string` })
    .max(max, `${label} must be at most ${max} characters`)
    .nullish();

const isBlank = (value: string | null | undefined) => value == null || value.trim() === '';

export const taskInputSchema = z.object({
  title: z
    .string({ error: 'Title is required' })
    .trim()
    .min(1, 'Title is required')
    .max(120, 'Title must be at most 120 characters'),
  descriptionShort: optionalText('Short description', 255),
  descriptionLong: optionalText('Long description', 5000),
  status: z
    .enum(statuses, { error: 'Status must be one of: new, doing, done' })
    .optional()
    .describe('Defaults to "new"'),
  priority: z.enum(priorities, { error: 'Priority must be one of: low, medium, high' }),
  dueDate: z
    .string({ error: 'Due date must be a valid date (YYYY-MM-DD)' })
    .refine((value) => isBlank(value) || z.iso.date().safeParse(value).success, {
      error: 'Due date must be a valid date (YYYY-MM-DD)',
    })
    .meta({ description: 'Date only, YYYY-MM-DD', format: 'date' })
    .nullish(),
});

export type TaskInput = z.output<typeof taskInputSchema>;

// Blank optional strings are stored as NULL, the title is already trimmed by the schema
export function toRowValues(input: TaskInput) {
  const orNull = (value: string | null | undefined) => (isBlank(value) ? null : value!);
  return {
    title: input.title,
    descriptionShort: orNull(input.descriptionShort),
    descriptionLong: orNull(input.descriptionLong),
    status: input.status ?? 'new',
    priority: input.priority,
    dueDate: orNull(input.dueDate),
  };
}

export const taskSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  descriptionShort: z.string().nullable(),
  descriptionLong: z.string().nullable(),
  status: z.enum(statuses),
  priority: z.enum(priorities),
  dateCreated: z.string().describe('UTC date and time, ISO 8601'),
  dueDate: z.string().nullable().describe('Date only, YYYY-MM-DD'),
});

export const taskParamsSchema = z.object({
  id: z.coerce.number().int().nonnegative(),
});

export const errorSchema = z.object({
  message: z.string(),
  errors: z.array(z.object({ field: z.string(), message: z.string() })),
});

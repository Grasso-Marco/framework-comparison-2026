import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const statuses = ['new', 'doing', 'done'] as const;
export const priorities = ['low', 'medium', 'high'] as const;

// ORM mapping: describes the EXISTING table from database/schema.sql.
// Drizzle never creates or migrates it. The property name (camelCase) is what
// the API exposes, the string argument is the snake_case column in the database.
export const tasks = sqliteTable('tasks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  descriptionShort: text('description_short'),
  descriptionLong: text('description_long'),
  status: text('status', { enum: statuses }).notNull().default('new'),
  priority: text('priority', { enum: priorities }).notNull(),
  dateCreated: text('date_created').notNull(),
  dueDate: text('due_date'),
});

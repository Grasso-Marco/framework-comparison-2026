import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export const statuses = ['new', 'doing', 'done'] as const;
export const priorities = ['low', 'medium', 'high'] as const;

export type Status = (typeof statuses)[number];
export type Priority = (typeof priorities)[number];

// ORM mapping: describes the EXISTING table from database/schema.sql.
// TypeORM never creates or syncs it (there is no `synchronize` anywhere).
// The camelCase properties are the JSON names, `name` points to the snake_case column.
// Dates are plain text columns, the database stores ISO strings and so does the API.
@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  title: string;

  @Column({ name: 'description_short', type: 'text', nullable: true })
  descriptionShort: string | null;

  @Column({ name: 'description_long', type: 'text', nullable: true })
  descriptionLong: string | null;

  @Column({ type: 'text' })
  status: Status;

  @Column({ type: 'text' })
  priority: Priority;

  @Column({ name: 'date_created', type: 'text' })
  dateCreated: string;

  @Column({ name: 'due_date', type: 'text', nullable: true })
  dueDate: string | null;
}

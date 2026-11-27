import { Transform } from 'class-transformer';
import {
  IsIn,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { priorities, statuses } from './task.entity.js';
import type { Priority, Status } from './task.entity.js';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

const DUE_DATE_MESSAGE = 'Due date must be a valid date (YYYY-MM-DD)';

// Validation: decorators on a DTO class, checked by the global ValidationPipe (see app.module.ts).
// The messages are part of the API contract. Decorators run from bottom to top and the pipe
// stops at the first failing rule of a property, so the type check is placed last.
export class TaskInputDto {
  @Transform(trim)
  @MaxLength(120, { message: 'Title must be at most 120 characters' })
  @IsNotEmpty({ message: 'Title is required' })
  @IsString({ message: 'Title is required' })
  title: string;

  @IsOptional()
  @MaxLength(255, { message: 'Short description must be at most 255 characters' })
  @IsString({ message: 'Short description must be a string' })
  descriptionShort?: string | null;

  @IsOptional()
  @MaxLength(5000, { message: 'Long description must be at most 5000 characters' })
  @IsString({ message: 'Long description must be a string' })
  descriptionLong?: string | null;

  // Optional, but an explicit null is not allowed. Defaults to "new" in the service.
  @ValidateIf((_, value) => value !== undefined)
  @IsIn(statuses, { message: 'Status must be one of: new, doing, done' })
  status?: Status;

  @IsIn(priorities, { message: 'Priority must be one of: low, medium, high' })
  priority: Priority;

  // null and blank strings are allowed (stored as NULL), anything else must be a real date
  @ValidateIf((_, value) => value != null && !(typeof value === 'string' && value.trim() === ''))
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: DUE_DATE_MESSAGE })
  @IsISO8601({ strict: true }, { message: DUE_DATE_MESSAGE })
  dueDate?: string | null;
}

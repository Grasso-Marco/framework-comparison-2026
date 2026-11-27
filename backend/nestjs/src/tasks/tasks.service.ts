import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity.js';
import { TaskInputDto } from './task-input.dto.js';

// Blank optional strings are stored as NULL (the title is already trimmed by the DTO)
const orNull = (value: string | null | undefined) => (value == null || value.trim() === '' ? null : value);

function toColumns(input: TaskInputDto) {
  return {
    title: input.title,
    descriptionShort: orNull(input.descriptionShort),
    descriptionLong: orNull(input.descriptionLong),
    status: input.status ?? 'new',
    priority: input.priority,
    dueDate: orNull(input.dueDate),
  };
}

// date_created is set here, never by the client. Format: 2026-11-27T09:30:00Z
const nowUtc = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

@Injectable()
export class TasksService {
  // Dependency injection: Nest provides the repository registered by TypeOrmModule.forFeature
  constructor(@InjectRepository(Task) private readonly tasks: Repository<Task>) {}

  findAll(): Promise<Task[]> {
    return this.tasks.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.tasks.findOneBy({ id });
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  create(input: TaskInputDto): Promise<Task> {
    return this.tasks.save(this.tasks.create({ ...toColumns(input), dateCreated: nowUtc() }));
  }

  async update(id: number, input: TaskInputDto): Promise<Task> {
    const task = await this.findOne(id);
    Object.assign(task, toColumns(input));
    return this.tasks.save(task);
  }

  async remove(id: number): Promise<void> {
    await this.tasks.remove(await this.findOne(id));
  }
}

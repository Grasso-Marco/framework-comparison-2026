import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { ApiBadRequestResponse, ApiNotFoundResponse, ApiOperation, ApiTags, ApiUnprocessableEntityResponse } from '@nestjs/swagger';
import { ErrorBody } from '../errors/error.dto.js';
import { Task } from './task.entity.js';
import { TaskIdPipe } from './task-id.pipe.js';
import { TaskInputDto } from './task-input.dto.js';
import { TasksService } from './tasks.service.js';

const badRequest = ApiBadRequestResponse({ type: ErrorBody, description: 'Malformed request' });
const notFound = ApiNotFoundResponse({ type: ErrorBody, description: 'Task not found' });
const invalid = ApiUnprocessableEntityResponse({ type: ErrorBody, description: 'Validation failed' });

// Routing: the controller maps HTTP routes to methods, "api" is added as global prefix in main.ts
@ApiTags('tasks')
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  @ApiOperation({ summary: 'List all tasks' })
  findAll(): Promise<Task[]> {
    return this.tasks.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one task' })
  @badRequest
  @notFound
  findOne(@Param('id', TaskIdPipe) id: number): Promise<Task> {
    return this.tasks.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a task' })
  @badRequest
  @invalid
  create(@Body() input: TaskInputDto): Promise<Task> {
    return this.tasks.create(input);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a task (replaces all editable fields)' })
  @badRequest
  @notFound
  @invalid
  update(@Param('id', TaskIdPipe) id: number, @Body() input: TaskInputDto): Promise<Task> {
    return this.tasks.update(id, input);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete a task' })
  @badRequest
  @notFound
  remove(@Param('id', TaskIdPipe) id: number): Promise<void> {
    return this.tasks.remove(id);
  }
}

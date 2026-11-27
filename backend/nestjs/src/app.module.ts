import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module.js';

// backend/nestjs/src (or dist) -> database/tasks.db at the project root
const DATABASE_FILE = join(import.meta.dirname, '../../../database/tasks.db');

// The root module wires the database connection and the feature modules together
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: DATABASE_FILE,
      fileMustExist: true,
      autoLoadEntities: true,
      // The schema lives in database/schema.sql only, TypeORM must never touch it
      synchronize: false,
    }),
    TasksModule,
  ],
})
export class AppModule {}

import { BadRequestException, Injectable } from '@nestjs/common';
import type { PipeTransform } from '@nestjs/common';

// Pipe: transforms and validates a route parameter before the handler runs.
// Anything that is not a plain non-negative integer is a malformed request (400).
@Injectable()
export class TaskIdPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    const id = Number(value);
    if (!/^\d+$/.test(value) || !Number.isSafeInteger(id)) {
      throw new BadRequestException('Invalid task id');
    }
    return id;
  }
}

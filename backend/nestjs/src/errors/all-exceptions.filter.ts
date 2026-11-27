import { Catch, HttpException, Logger } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import type { Response } from 'express';

// Exception filter: every error leaves the API in the same shape
// { message, errors: [{ field, message }] }
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('Errors');

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof HttpException) {
      const body = exception.getResponse() as { message?: string; errors?: unknown[] } | string;
      let message = typeof body === 'string' ? body : (body.message ?? exception.message);
      const errors = typeof body === 'string' ? [] : (body.errors ?? []);

      // Nest answers unknown routes with "Cannot GET /path"
      if (exception.getStatus() === 404 && message.startsWith('Cannot ')) {
        message = 'Route not found';
      }
      return response.status(exception.getStatus()).json({ message, errors });
    }

    // Client errors raised by Express itself (for example invalid JSON)
    const status = (exception as { status?: number }).status;
    if (typeof status === 'number' && status >= 400 && status < 500) {
      return response.status(status).json({ message: (exception as Error).message, errors: [] });
    }

    this.logger.error(exception);
    return response.status(500).json({ message: 'Internal server error', errors: [] });
  }
}

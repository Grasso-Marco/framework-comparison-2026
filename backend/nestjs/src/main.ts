import { UnprocessableEntityException, ValidationPipe } from '@nestjs/common';
import type { ValidationError } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './errors/all-exceptions.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: [1, 2, 3, 4].map((n) => `http://localhost:300${n}`),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  });
  app.useGlobalFilters(new AllExceptionsFilter());

  // Validation: failed DTO rules become a 422 with one { field, message } per invalid property
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      stopAtFirstError: true,
      exceptionFactory: (problems: ValidationError[]) =>
        new UnprocessableEntityException({
          message: 'Validation failed',
          errors: problems.map((problem) => ({
            field: problem.property,
            message: Object.values(problem.constraints ?? {})[0],
          })),
        }),
    }),
  );

  // OpenAPI: generated from the controllers and DTOs, Scalar renders it at /docs
  const config = new DocumentBuilder().setTitle('Tasks API (NestJS)').setVersion('1.0.0').build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, { ui: false, raw: ['json'], jsonDocumentUrl: 'docs/openapi.json' });
  app.use('/docs', apiReference({ url: '/docs/openapi.json' }));

  await app.listen(8000);
}
await bootstrap();

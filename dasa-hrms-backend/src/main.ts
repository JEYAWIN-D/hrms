import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import helmet from 'helmet';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.use(helmet());
  app.enableCors({
    origin: (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:5173').split(','),
    credentials: true,
  });

  const globalPrefix = 'api/v1';
  app.setGlobalPrefix(globalPrefix);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
    })
  );

  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  // Swagger OpenAPI 3.0 configuration
  const config = new DocumentBuilder()
    .setTitle('DASA TECH Universal Enterprise HRMS API')
    .setDescription(
      'Multi-tenant, multi-company, multi-industry enterprise human resource management system API contracts.'
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter your JWT access token',
        in: 'header',
      },
      'JWT'
    )
    .addTag('Authentication', 'Tenant registration, user login, and token refresh')
    .addTag('Organization', 'Company, Branch, Department, and Designation management')
    .addTag('Employees', 'Employee lifecycle, profile, documentation, and history')
    .addTag('Attendance', 'Punch ingestion, daily summary calculation, regularization')
    .addTag('Payroll', 'Salary structures, payroll period runs, exact decimal calculation')
    .addTag('System Health', 'Service readiness and database connectivity checks')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 4000;
  await app.listen(port);
  logger.log(`Universal HRMS API running on: http://localhost:${port}/${globalPrefix}`);
  logger.log(`Interactive API Documentation: http://localhost:${port}/api/docs`);
}

bootstrap();

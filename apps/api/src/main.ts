import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';

import { AppModule } from './app.module.js';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Préfixe commun de toutes les routes API
  app.setGlobalPrefix('api/v1');

  // Configuration CORS
  const allowedOrigins = configService
    .get<string>('CORS_ORIGIN', 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim());

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });

  // Validation globale des données entrantes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Gestion globale des erreurs HTTP
  app.useGlobalFilters(new HttpExceptionFilter());

  // Port du serveur
  const port = configService.get<number>('PORT', 3000);

  await app.listen(port);

  console.log(`API disponible sur http://localhost:${port}/api/v1`);
}

bootstrap();
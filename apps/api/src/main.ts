import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Préfixe commun de toutes les routes API
  app.setGlobalPrefix('api/v1');

  // Autoriser le frontend Web
  const allowedOrigins = (
    process.env.CORS_ORIGIN ?? 'http://localhost:5173'
  ).split(',');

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

  const port = process.env.PORT ?? 3000;

  await app.listen(port);

  console.log(`API disponible sur http://localhost:${port}/api/v1`);
}

bootstrap();
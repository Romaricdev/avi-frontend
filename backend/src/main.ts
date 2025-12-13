/**
 * Point d'entrée du backend MINCOM AVI
 * Setup initial - Aucune logique métier
 */
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configuration CORS (à affiner selon les besoins)
  app.enableCors();
  
  const port = process.env.PORT || 4000;
  await app.listen(port);
  
  console.log(`🚀 Backend MINCOM AVI démarré sur http://localhost:${port}`);
}

bootstrap();


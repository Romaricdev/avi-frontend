/**
 * Module principal de l'application
 * Setup initial - Structure uniquement
 */
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    // Configuration globale
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // Les modules métier seront ajoutés ici
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


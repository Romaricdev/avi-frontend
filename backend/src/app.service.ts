/**
 * Service principal
 * Setup initial - Aucune logique métier
 */
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Backend MINCOM AVI - Setup initial v0.0.1';
  }
}


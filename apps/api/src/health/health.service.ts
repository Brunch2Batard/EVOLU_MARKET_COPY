import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async check() {
    try {
      // Vérification réelle de la connexion PostgreSQL
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        timestamp: new Date().toISOString(),
        services: {
          api: {
            status: 'ok',
          },
          database: {
            status: 'ok',
          },
        },
      };
    } catch {
      throw new ServiceUnavailableException({
        status: 'error',
        message: 'Un service est indisponible.',
        services: {
          api: {
            status: 'ok',
          },
          database: {
            status: 'error',
          },
        },
      });
    }
  }
}

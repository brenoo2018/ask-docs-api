import { Controller, Get } from '@nestjs/common';
import { Pool } from 'pg';

@Controller('health')
export class HealthController {
  constructor(private readonly pool: Pool) {}

  @Get()
  async check() {
    await this.pool.query('SELECT 1');
    return { status: 'ok', database: 'up' };
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    };
  }

  getInfo() {
    return {
      name: 'Yemekçi API',
      version: '1.0.0',
      description: 'Restaurant Management System',
      documentation: '/api/v1/docs',
    };
  }
}

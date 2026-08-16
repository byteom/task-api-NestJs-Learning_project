/**
 * AppController — Default routes (health check / welcome)
 *
 * @Controller() — class ko NestJS controller banata hai.
 * Controller sirf HTTP request receive karta hai aur Service ko call karta hai.
 * Business logic controller me nahi, Service me likhni chahiye.
 */
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  /**
   * Dependency Injection (DI):
   * NestJS constructor me AppService automatically inject karta hai.
   * Hum manually `new AppService()` nahi likhte — framework handle karta hai.
   */
  constructor(private readonly appService: AppService) {}

  /** GET / — simple hello endpoint */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /** GET /nameste/v1 — custom route example */
  @Get('nameste/v1')
  getNameste(): string {
    return this.appService.getNameste();
  }
}

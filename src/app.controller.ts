import { Controller, Get } from '@nestjs/common';
import { AppService  } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('nameste/v1')
  getNameste(): string {
    return this.appService.getNameste();
  }
}

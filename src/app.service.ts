/**
 * AppService — Simple business logic for default routes
 *
 * @Injectable() — batata hai ki yeh class DI container me register ho sakti hai.
 * Bina is decorator ke NestJS is service ko inject nahi kar payega.
 */
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getNameste(): string {
    return 'Nameste World!';
  }
}

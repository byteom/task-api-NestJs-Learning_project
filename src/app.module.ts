/**
 * AppModule — Root module (poori app ka "container")
 *
 * NestJS me har cheez modules me organize hoti hai.
 * AppModule sabse upar wala module hai jo baaki modules ko import karta hai.
 *
 * Module ke 3 main parts:
 * - imports:    doosre modules (jaise TaskModule)
 * - controllers: HTTP routes handle karte hain
 * - providers:  business logic / services (Dependency Injection se inject hote hain)
 */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';

@Module({
  imports: [TaskModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

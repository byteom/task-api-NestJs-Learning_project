/**
 * TaskModule — Task feature ka apna module
 *
 * Bade apps me har feature alag module me hota hai (UsersModule, AuthModule, etc.).
 * Isse code organized rehta hai aur modules ko doosri jagah reuse kar sakte ho.
 *
 * TaskModule me:
 * - TaskController → /tasks routes
 * - TaskService    → tasks ki business logic
 */
import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';

@Module({
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}

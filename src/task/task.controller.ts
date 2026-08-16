/**
 * TaskController — /tasks routes handle karta hai
 *
 * Request flow (NestJS me yeh pattern follow karo):
 *   Client → Controller → Service → Data → Service → Controller → Client
 *
 * Controller me sirf:
 * - route define karo (@Get, @Post, etc.)
 * - params/body lo (@Param, @Body)
 * - service method call karo
 */
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Patch,
  Delete,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskService } from './task.service';
import type { Task } from './task.interface';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller()
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  /** GET /tasks — saari tasks list karo */
  @Get('/tasks')
  getAllTasks(): Array<Task> {
    return this.taskService.getAllTasks();
  }

  /**
   * GET /tasks/:id — ek task id se fetch karo
   *
   * @Param('id', ParseIntPipe) — URL se id string aati hai,
   * ParseIntPipe use number me convert karta hai.
   * Invalid id (jaise /tasks/abc) pe automatic 400 Bad Request milta hai.
   */
  @Get('/tasks/:id')
  getTaskById(@Param('id', ParseIntPipe) id: number): Task {
    return this.taskService.getTaskById(id);
  }

  /**
   * POST /tasks — nayi task create karo
   *
   * @Body() — request body ko CreateTaskDto me map karta hai.
   * ValidationPipe (main.ts me) body validate karta hai before yahan pahunche.
   *
   * Example body: { "title": "Learn TypeScript" }
   */
  @Post('/tasks')
  createTask(@Body() createTaskDto: CreateTaskDto): Task {
    return this.taskService.createTask(createTaskDto);
  }

  // controller
@Patch('/tasks/:id')
updateTask(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskDto): Task {
    return this.taskService.updateTask(id, dto);
}

@Delete('/tasks/:id')
@HttpCode(204)
deleteTask(@Param('id', ParseIntPipe) id: number): void {
    this.taskService.deleteTask(id);
}
}

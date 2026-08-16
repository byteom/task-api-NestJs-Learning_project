import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskService } from './task.service';
import type { Task } from './task.interface';

@Controller()
export class TaskController {
    constructor(private readonly taskService: TaskService) {}

    @Get('/tasks')
    getAllTasks(): Array<Task> {
        return this.taskService.getAllTasks();
    }

    @Get('/tasks/:id')
    getTaskById(@Param('id', ParseIntPipe) id: number): Task {
        return this.taskService.getTaskById(id);
    }

    @Post('/tasks')
    createTask(@Body() createTaskDto: CreateTaskDto): Task {
        return this.taskService.createTask(createTaskDto);
    }
}

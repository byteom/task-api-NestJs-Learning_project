import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './task.interface';

@Injectable()
export class TaskService {
    private readonly tasks: Array<Task> = [
        { id: 1, title: 'Learn NestJS' },
        { id: 2, title: 'Build API' },
    ];

    getAllTasks(): Array<Task> {
        return this.tasks;
    }

    getTaskById(id: number): Task {
        const task = this.tasks.find((t) => t.id === id);
        if (!task) {
            throw new NotFoundException(`Task with id ${id} not found`);
        }
        return task;
    }

    createTask(createTaskDto: CreateTaskDto): Task {
        const newTask: Task = {
            id: this.tasks.length
                ? Math.max(...this.tasks.map((t) => t.id)) + 1
                : 1,
            title: createTaskDto.title,
        };
        this.tasks.push(newTask);
        return newTask;
    }
}

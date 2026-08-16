/**
 * TaskService — Tasks ki business logic yahan hoti hai
 *
 * Controller HTTP handle karta hai, Service actual kaam karta hai.
 * Baad me database (TypeORM, Prisma) bhi yahi connect hoga.
 *
 * Abhi data in-memory array me hai — server restart pe data reset ho jayega.
 */
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import{UpdateTaskDto}  from "./dto/update-task.dto" 
import { Task } from './task.interface';

@Injectable()
export class TaskService {
  /**
   * In-memory task store (temporary — learning ke liye)
   *
   * readonly = is variable ko dobara assign nahi kar sakte (this.tasks = [] ❌)
   * lekin array ke andar push/pop kar sakte ho (this.tasks.push() ✅)
   *
   * readonly sirf reference lock karta hai, array ke contents ko nahi.
   */
  private readonly tasks: Array<Task> = [
    { id: 1, title: 'Learn NestJS' },
    { id: 2, title: 'Build API' },
  ];

  /** Saari tasks return karo */
  getAllTasks(): Array<Task> {
    return this.tasks;
  }

  /**
   * ID se ek task dhundho
   *
   * NotFoundException → NestJS automatically 404 response bhejta hai.
   * Khud res.status(404) likhne ki zaroorat nahi.
   */
  getTaskById(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);

    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return task;
  }

  /**
   * Nayi task create karo
   *
   * ID auto-generate: existing tasks me sabse badi id + 1
   * Empty array ho to id = 1 se start
   */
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

 // service
updateTask(id: number, dto: UpdateTaskDto): Task {
  const task = this.getTaskById(id); // reuse existing method — already throws NotFoundException
  Object.assign(task, dto);
  return task;
}

deleteTask(id: number): void {
  const task = this.getTaskById(id); // existence check
  this.tasks.splice(this.tasks.indexOf(task), 1);
}
}

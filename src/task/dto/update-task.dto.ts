/**
 * UpdateTaskDto — Future PATCH/PUT endpoint ke liye (abhi use nahi ho raha)
 *
 * PartialType(CreateTaskDto) — CreateTaskDto ke saare fields optional bana deta hai.
 * Matlab update me sirf jo field change karni ho woh bhej sakte ho.
 *
 * Example (jab PATCH add karoge):
 *   PATCH /tasks/1  { "title": "Updated title" }
 */
import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {}

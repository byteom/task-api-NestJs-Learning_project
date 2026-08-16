/**
 * CreateTaskDto — POST /tasks ke liye request body ka shape
 *
 * DTO = Data Transfer Object
 * Client se aane wale data ko define + validate karta hai.
 *
 * class-validator decorators runtime pe check karte hain:
 * - @IsString()    → title string hona chahiye
 * - @IsNotEmpty()  → khali string allowed nahi
 * - @MaxLength(100) → 100 characters se zyada nahi
 *
 * Note: id yahan nahi hai — server khud generate karta hai (service me).
 */
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;
}

/**
 * Task Interface — Task object ka shape define karta hai
 *
 * Interface sirf TypeScript compile-time type hai — runtime pe exist nahi karta.
 * Isse pata rehta hai har task me `id` (number) aur `title` (string) hoga.
 */
export interface Task {
  id: number;
  title: string;
}

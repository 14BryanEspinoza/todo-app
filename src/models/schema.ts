import { z } from 'zod';
import type { NewTaskInput, Task } from './task';

export const taskPrioritySchema = z.enum(['low', 'medium', 'high']);

const optionalDueDate = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.iso.date().optional(),
);

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'La tarea tiene que tener al menos 3 caracteres')
    .max(50, 'La tarea no puede superar los 50 caracteres'),
  priority: taskPrioritySchema,
  dueDate: optionalDueDate,
}) satisfies z.ZodType<NewTaskInput>;

export const storedTaskSchemaV1 = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  completed: z.boolean(),
  createdAt: z.string(),
});

export const storedTasksSchemaV1 = z.array(storedTaskSchemaV1);

export const storedTaskSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  completed: z.boolean(),
  createdAt: z.string(),
  priority: taskPrioritySchema,
  dueDate: optionalDueDate,
}) satisfies z.ZodType<Task>;

export const storedTasksSchema = z.array(storedTaskSchema);

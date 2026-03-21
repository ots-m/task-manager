import { z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .min(3, "Заголовок не менее 3 символов")
    .max(100, "Заголовок не более 100 символов"),
  description: z
    .string()
    .min(5, "Описание не менее 5 символов")
    .max(500, "Описание не более 500 символов"),
});

export type TaskFormData = z.infer<typeof taskSchema>;

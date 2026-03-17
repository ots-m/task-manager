export interface Task {
  id: number;
  title: string;
  description: string;
}

export type CreateTaskDto = Omit<Task, "id">;
export type UpdateTaskDto = Partial<CreateTaskDto>;

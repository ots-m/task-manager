export interface Task {
  id: number;
  title: string;
  description: string;
  createdAt: string;
}

export type CreateTaskDto = {
  title: string;
  description: string;
};

export type UpdateTaskDto = Partial<CreateTaskDto>;

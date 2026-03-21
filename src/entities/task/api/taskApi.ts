import { BASE_URL, TASKS_PER_PAGE } from "../../../shared/config/api";
import type { Task, CreateTaskDto, UpdateTaskDto } from "../model/types";

export interface FetchTasksResponse {
  data: Task[];
  nextPage: number | null;
}

export async function fetchTasks(page: number): Promise<FetchTasksResponse> {
  try {
    const response = await fetch(
      `${BASE_URL}/tasks?_page=${page}&_per_page=${TASKS_PER_PAGE}&_sort=-createdAt`,
    );

    if (!response.ok) throw new Error("Ошибка при загрузке задач");

    const json = await response.json();

    return {
      data: json.data,
      nextPage: json.next,
    };
  } catch (error) {
    throw error instanceof Error ? error : new Error("Неизвестная ошибка");
  }
}

// GET /tasks/:id
export async function fetchTaskById(id: string | number): Promise<Task> {
  const response = await fetch(`${BASE_URL}/tasks/${id}`);

  if (!response.ok) throw new Error(`Задача #${id} не найдена`);

  return response.json();
}

// POST /tasks
export async function createTask(dto: CreateTaskDto): Promise<Task> {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...dto,
      createdAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) throw new Error("Ошибка при создании задачи");
  return response.json();
}

// PATCH /tasks/:id
export async function updateTask(
  id: string | number,
  dto: UpdateTaskDto,
): Promise<Task> {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });
  if (!response.ok) throw new Error(`Ошибка при обновлении задачи #${id}`);
  return response.json();
}

// DELETE /tasks/:id
export async function deleteTask(id: string | number): Promise<void> {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error(`Ошибка при удалении задачи #${id}`);
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask, type Task } from "../../entities/task";
import { Modal } from "../../shared/ui";
import styles from "./UpdateTaskForm.module.scss";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  taskSchema,
  type TaskFormData,
} from "../../entities/task/model/validation";

interface Props {
  task: Task;
  onClose: () => void;
}

export function UpdateTaskForm({ task, onClose }: Props) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task.title,
      description: task.description,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: { title: string; description: string }) =>
      updateTask(task.id, data),
    onSuccess: (updatedTask) => {
      queryClient.setQueryData(["task", String(task.id)], updatedTask);
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      onClose();
    },
    onError: (error) => {
      console.error("Ошибка создания:", error.message);
    },
  });

  function onSubmit(data: TaskFormData) {
    mutation.mutate(data);
  }

  return (
    <Modal title="Редактировать задачу" onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <label className={styles.label}>
          Заголовок
          <input
            className={styles.input}
            {...register("title")}
            placeholder="Введите заголовок"
            autoFocus
          />
          {errors.title && (
            <span className={styles.error}>{errors.title.message}</span>
          )}
        </label>

        <label className={styles.label}>
          Описание
          <textarea
            className={styles.textarea}
            {...register("description")}
            placeholder="Введите описание"
            rows={4}
          />
          {errors.description && (
            <span className={styles.error}>{errors.description.message}</span>
          )}
        </label>

        {mutation.isError && (
          <p className={styles.error}>Ошибка при обновлении задачи</p>
        )}

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={onClose}>
            Отмена
          </button>
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={mutation.isPending || isSubmitting}
          >
            {mutation.isPending ? "Сохранение..." : "Сохранить"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

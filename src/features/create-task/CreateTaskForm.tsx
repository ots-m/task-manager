import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask } from "../../entities/task";
import { Modal } from "../../shared/ui";
import styles from "./CreateTaskForm.module.scss";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  taskSchema,
  type TaskFormData,
} from "../../entities/task/model/validation";
import { useForm } from "react-hook-form";

interface Props {
  onClose: () => void;
}

export function CreateTaskForm({ onClose }: Props) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
  });

  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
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
    <Modal title="Новая задача" onClose={onClose}>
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
          <p className={styles.error}>Ошибка при создании задачи</p>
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
            {mutation.isPending ? "Создание..." : "Создать"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

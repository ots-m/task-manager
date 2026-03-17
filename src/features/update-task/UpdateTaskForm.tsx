import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask, type Task } from "../../entities/task";
import { Modal } from "../../shared/ui";
import styles from "./UpdateTaskForm.module.scss";

interface Props {
  task: Task;
  onClose: () => void;
}

export function UpdateTaskForm({ task, onClose }: Props) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: { title: string; description: string }) =>
      updateTask(task.id, data),
    onSuccess: (updatedTask) => {
      queryClient.setQueryData(["task", String(task.id)], updatedTask);
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      onClose();
    },
  });

  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    mutation.mutate({ title: title.trim(), description: description.trim() });
  }

  return (
    <Modal title="Редактировать задачу" onClose={onClose}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Заголовок
          <input
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        </label>

        <label className={styles.label}>
          Описание
          <textarea
            className={styles.textarea}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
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
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Сохранение..." : "Сохранить"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

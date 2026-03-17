import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask } from "../../entities/task";
import { Modal } from "../../shared/ui";
import styles from "./CreateTaskForm.module.scss";

interface Props {
  onClose: () => void;
}

export function CreateTaskForm({ onClose }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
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
    <Modal title="Новая задача" onClose={onClose}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Заголовок
          <input
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введите заголовок"
            autoFocus
          />
        </label>

        <label className={styles.label}>
          Описание
          <textarea
            className={styles.textarea}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Введите описание"
            rows={4}
          />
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
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Создание..." : "Создать"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

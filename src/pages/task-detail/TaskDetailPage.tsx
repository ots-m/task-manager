import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchTaskById } from "../../entities/task";
import { UpdateTaskForm } from "../../features/update-task/UpdateTaskForm";
import { DeleteTaskButton } from "../../features/delete-task/DeleteTaskButton";
import styles from "./TaskDetailPage.module.scss";

export function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const {
    data: task,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["task", id],
    queryFn: () => fetchTaskById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return <div className={styles.state}>Загрузка...</div>;
  }

  if (isError || !task) {
    return (
      <div className={styles.page}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          Назад
        </button>
        <div className={styles.state}>Задача не найдена</div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        Назад
      </button>

      <article className={styles.card}>
        <h1 className={styles.title}>{task.title}</h1>
        <p className={styles.description}>{task.description}</p>
        <div className={styles.actions}>
          <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
            Редактировать
          </button>
          <DeleteTaskButton taskId={task.id} />
        </div>
      </article>

      {isEditing && (
        <UpdateTaskForm task={task} onClose={() => setIsEditing(false)} />
      )}
    </div>
  );
}

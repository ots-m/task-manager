import { useState } from "react";
import { TaskList } from "../../widgets/task-list/TaskList";
import { CreateTaskForm } from "../../features/create-task/CreateTaskForm";
import styles from "./TaskListPage.module.scss";

export function TaskListPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Задачи</h1>
        <button
          className={styles.createBtn}
          onClick={() => setIsModalOpen(true)}
        >
          Создать
        </button>
      </header>
      <main className={styles.content}>
        <TaskList />
      </main>

      {isModalOpen && <CreateTaskForm onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}

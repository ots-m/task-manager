import { Link } from "react-router-dom";
import type { Task } from "../../entities/task";
import styles from "./TaskCard.module.scss";

interface Props {
  task: Task;
  index: number;
}

export function TaskCard({ task, index }: Props) {
  return (
    <div className={styles.card}>
      <span className={styles.index}>{index}</span>

      <div className={styles.body}>
        <h2 className={styles.title}>{task.title}</h2>
        <p className={styles.description}>{task.description}</p>
      </div>

      <Link to={`/tasks/${task.id}`} className={styles.viewBtn}>
        Просмотр
      </Link>
    </div>
  );
}

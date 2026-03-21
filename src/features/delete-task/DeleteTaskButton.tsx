import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { deleteTask } from "../../entities/task";
import styles from "./DeleteTaskButton.module.scss";

interface Props {
  taskId: number;
}

export function DeleteTaskButton({ taskId }: Props) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: () => deleteTask(taskId),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["task", String(taskId)] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      navigate("/");
    },
    onError: (error) => {
      console.error("Ошибка создания:", error.message);
    },
  });

  function handleClick() {
    const confirmed = window.confirm(
      "Удалить задачу? Это действие необратимо.",
    );
    if (confirmed) {
      mutation.mutate();
    }
  }

  return (
    <button
      className={styles.btn}
      onClick={handleClick}
      disabled={mutation.isPending}
    >
      {mutation.isPending ? "Удаление..." : "Удалить задачу"}
    </button>
  );
}

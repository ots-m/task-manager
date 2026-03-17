import { useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { fetchTasks } from "../../entities/task";
import { TaskCard } from "../task-card/TaskCard";
import styles from "./TaskList.module.scss";

export function TaskList() {
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["tasks"],
    queryFn: ({ pageParam }) => fetchTasks(pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  });

  const allTasks = data?.pages.flatMap((page) => page.data) ?? [];

  const virtualizer = useVirtualizer({
    count: allTasks.length,
    getScrollElement: () => containerRef.current,
    estimateSize: () => 80,
    overscan: 5,
    gap: 8,
  });

  const virtualItems = virtualizer.getVirtualItems();

  useEffect(() => {
    if (virtualItems.length === 0) return;

    const lastVisibleItem = virtualItems[virtualItems.length - 1];

    if (
      lastVisibleItem.index >= allTasks.length - 1 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
  }, [
    virtualItems,
    allTasks.length,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  ]);

  if (isLoading) {
    return <div className={styles.state}>Загрузка...</div>;
  }

  if (isError) {
    return <div className={styles.state}>Ошибка загрузки задач</div>;
  }

  return (
    <div ref={containerRef} className={styles.scrollContainer}>
      <div
        className={styles.innerContainer}
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        {virtualItems.map((virtualItem) => {
          const task = allTasks[virtualItem.index];

          return (
            <div
              key={virtualItem.key}
              className={styles.virtualRow}
              style={{
                height: `${virtualItem.size}px`,
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              <TaskCard task={task} index={virtualItem.index + 1} />
            </div>
          );
        })}
      </div>

      {isFetchingNextPage && (
        <div className={styles.loadingMore}>Загрузка...</div>
      )}
    </div>
  );
}

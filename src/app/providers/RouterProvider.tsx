import {
  createBrowserRouter,
  RouterProvider as ReactRouterProvider,
} from "react-router-dom";
import { TaskListPage } from "../../pages/task-list/TaskListPage";
import { TaskDetailPage } from "../../pages/task-detail/TaskDetailPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <TaskListPage />,
  },
  {
    path: "/tasks/:id",
    element: <TaskDetailPage />,
  },
]);

export function RouterProvider() {
  return <ReactRouterProvider router={router} />;
}

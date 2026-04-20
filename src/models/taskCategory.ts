import { Task } from "./task";

export interface TaskCategory {
  id: number;
  taskCategoryName: string;
  taskList: Task[];
}
export interface TaskCategoryEvent {
  id: number;
  taskCategoryName: string;
  event: Event;
}


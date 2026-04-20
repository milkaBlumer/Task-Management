
import { Priority } from "./priority"
import { Status } from "./status"
import { TaskCategory } from "./taskCategory"


export interface Task{
    id: number
    title: string
    description: string
    status: Status
    deadline: Date
    priority: Priority
    taskCategory: TaskCategory
}

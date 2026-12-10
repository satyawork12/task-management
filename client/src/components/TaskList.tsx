import type { Task } from "../types/task.types";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
}

function taskList({ tasks }: TaskListProps) {

    return (
        <TaskCard tasks={tasks} />
    )
}


export default taskList;
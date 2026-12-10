import { useState } from "react";
import type { Task } from "../types/task.types";
import TaskCard from "./TaskCard";
import "./taskList.css";
import { EditTaskModel } from "./EditTaskModel";

interface TaskListProps {
  tasks: Task[];
  updateTask: (task: Task) => void;
  onDelete : (id : number) => void
}

function taskList({ tasks, updateTask , onDelete }: TaskListProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  function onClose() {
    setSelectedTask(null);
  }
  function setSelectedTaskFunction(task:Task){
    setSelectedTask(task);
  }
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard task={task} setSelectedTask={setSelectedTaskFunction} onDelete={onDelete}/>
      ))}

      {selectedTask && <EditTaskModel task={selectedTask} updateTask={updateTask} onClose={onClose}/>}
    </div>
  );
}

export default taskList;

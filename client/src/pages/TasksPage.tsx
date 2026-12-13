import { useEffect, useState } from "react";
import type { Task } from "../types/task.types";
import { getTasks } from "../services/task.service";
import TaskList from "../components/TaskList";
import { TaskForm } from "../components/TaskForm";
import { useQuery } from "@tanstack/react-query";

function TaskPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => getTasks({}),
  });

  if (isLoading) {
    return <p>Loading tasks...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }
  const task = data?.success ? data.data.tasks : [];

  function updateTask(updatedTask: Task) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id == updatedTask.id ? updatedTask : task)),
    );
  }
  function handleDeletedTask(deletedTaskId: number) {
    setTasks((prevTask) => prevTask.filter((task) => task.id != deletedTaskId));
  }

  function onClose() {
    setShowCreateModal(false);
  }

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <h1>My Tasks</h1>
      <button onClick={() => setShowCreateModal(true)}>+ Create Task</button>
      <TaskList
        tasks={task}
        updateTask={updateTask}
        onDelete={handleDeletedTask}
      />
      {showCreateModal && (
        <TaskForm
          onTaskCreated={(newTask: Task) =>
            setTasks((prev) => [...prev, newTask])
          }
          onClose={onClose}
        />
      )}
    </div>
  );
}

export default TaskPage;

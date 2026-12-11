import { useEffect, useState } from "react";
import type { Task } from "../types/task.types";
import { getTasks } from "../services/task.service";
import TaskList from "../components/TaskList";
import { TaskForm } from "../components/TaskForm";

function TaskPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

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

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const response = await getTasks({});
        if (!response.success) {
          setError(response.message);
        } else {
          setTasks(response.data.tasks);
        }
      } catch (error) {
        console.error("Fetch tasks error:", error);
        setError("Something went wrong while fetchinhg the tasks");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <p>Your task is loading</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div style={{"display":"flex", flexDirection:"column", alignItems : "center"}}>
      <h1>My Tasks</h1>
      <button onClick={() => setShowCreateModal(true)}>+ Create Task</button>
      <TaskList
        tasks={tasks}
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

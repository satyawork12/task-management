import { useEffect, useState } from "react";
import type { Task } from "../types/task.types";
import { getTasks } from "../services/task.service";
import TaskList from "../components/TaskList";

function TaskPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
    <div>
      <h1>My Tasks</h1>

      <TaskList tasks={tasks} />
    </div>
  );
}

export default TaskPage;

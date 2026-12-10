import type { Task } from "../types/task.types";
import "./TaskCard.css";
import { deleteTask } from "../services/task.service";

interface TaskCardType {
  task: Task;
  setSelectedTask: (task: Task) => void;
  onDelete: (id: number) => void;
}

function TaskCard({ task, setSelectedTask, onDelete }: TaskCardType) {
  function editButton() {
    setSelectedTask(task);
  }
  async function deleteButton() {
    const deletedTaskId = task.id;
    await deleteTask(task.id);
    onDelete(deletedTaskId)

  }
  return (
    <div className="task-card" key={task.id}>
      <h3>{task.title}</h3>

      <p>{task.description || "No description"}</p>

      <div className="task-fields">
        <div>
          <label>Status: </label>
          <select defaultValue={task.status}>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        <div>
          <label>Priority: </label>
          <select defaultValue={task.priority}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      <div className="task-buttons">
        <button onClick={editButton}>Edit</button>
        <button onClick={deleteButton}>Delete</button>
      </div>
    </div>
  );
}

export default TaskCard;

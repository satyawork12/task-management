
import type { Task } from "../types/task.types";
import "./TaskCard.css";

interface TaskCardProps {
  tasks: Task[];
}

function TaskCard({ tasks }: TaskCardProps) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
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
            <button>Edit</button>
            <button>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskCard;

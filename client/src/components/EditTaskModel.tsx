import { useState } from "react";
import {
  type TaskStatus,
  type Task,
  type TaskPriority,
  type UpdateTaskPayload,
} from "../types/task.types";
import { updateTaskApi } from "../services/task.service";
import "./EditTaskModal.css";

interface editTaskModel {
  task: Task;
  updateTask: (task: Task) => void;
  onClose: () => void;
}

export function EditTaskModel({ task, updateTask, onClose }: editTaskModel) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [dueDate, setDuedate] = useState(
    task.dueDate ? task.dueDate.slice(0, 10) : "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: any) {
    console.log("hello");
    e.preventDefault();
    const payload: UpdateTaskPayload = {
      title,
      description,
      priority,
      status,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
    };
    try {
      setLoading(true);
      setError(null);
      console.log("making update call");
      const response = await updateTaskApi(task.id, payload);
      if (response.success) {
        updateTask(response.data);
        onClose();
      } else {
        setError(response.message);
      }
    } catch {
      setError("Unable to update task. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit Task</h2>

        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Priority</label>
          <select
            defaultValue={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>

          <label>Status</label>
          <select
            defaultValue={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
          >
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>

          <label>Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDuedate(e.target.value)}
          />
          {error && <p className="error">{error}</p>}
          <div className="modal-buttons">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" disabled={loading}>
              {loading ? "saving" : "save changes "}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

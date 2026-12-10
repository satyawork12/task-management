

import { useState } from "react";
import type { FormEvent } from "react";

import type {
  Task,
  TaskPriority,
  CreateTaskPayload,
} from "../types/task.types";

import {createTask} from "../services/task.service"

interface CreateTaskModalProps {
  onTaskCreated: (task: Task) => void;
  onClose: () => void;
}

export function TaskForm({
  onTaskCreated,
  onClose,
}: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [dueDate, setDueDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const payload: CreateTaskPayload = {
      title,
      ...(description.trim() && { description }),
      priority,
      ...(dueDate && {
        dueDate: new Date(dueDate).toISOString(),
      }),
    };

    try {
      setLoading(true);
      setError("");

      const response = await createTask(payload);

      if (response.success) {
        onTaskCreated(response.data);
        onClose();
      } else {
        setError(response.message);
      }
    } catch {
      setError("Unable to create task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Create Task</h2>

        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            required
            minLength={3}
            maxLength={255}
          />

          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
          />

          <label>Priority</label>
          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as TaskPriority)
            }
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <label>Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <div className="modal-buttons">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

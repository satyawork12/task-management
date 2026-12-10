import type { CreateTaskPayload, GetTasksParams, UpdateTaskPayload } from "../types/task.types";
import api from "./api"

export async function createTask(data: CreateTaskPayload) {
    const response = await api.post("/tasks", data);
    return response.data
}

export async function getTasks(params: GetTasksParams) {
    const response = await api.get("/tasks", { params });
    return response.data;
}

export async function getTaskById(id: number) {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
}

export async function updateTas(id: number, data: UpdateTaskPayload) {
    const response = await api.patch(`/tasks/${id}`, data);
    return response.data;
}

export async function deleteTask(id: number) {
    await api.delete(`/tasks/${id}`);
}

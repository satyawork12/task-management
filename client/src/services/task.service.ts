import type { ApiResponse } from "../types/api.types";
import type { CreateTaskPayload, GetTasksData, GetTasksParams, Task, UpdateTaskPayload } from "../types/task.types";
import api from "./api"

export async function createTask(data: CreateTaskPayload): Promise<ApiResponse<Task>> {
    const response = await api.post("/tasks", data);
    if (!response.data.success) {
        throw new Error(response.data.message);
    }
    return response.data
}

export async function getTasks(params: GetTasksParams): Promise<ApiResponse<GetTasksData>> {

    const response = await api.get("/tasks", { params });
    return response.data;
}

export async function getTaskById(id: number): Promise<ApiResponse<Task>> {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
}

export async function updateTaskApi(id: number, data: UpdateTaskPayload): Promise<ApiResponse<Task>> {
    const response = await api.patch(`/tasks/${id}`, data);
    if (!response.data.success) {
        throw new Error(response.data.message);
    }
    return response.data;
}

export async function deleteTask(id: number): Promise<void> {
    await api.delete(`/tasks/${id}`);
}

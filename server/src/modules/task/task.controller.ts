import type { NextFunction, Request, Response } from "express";
import { createTaskService, getTaskById, getTasksService, updateTaskService, deleteTaskService } from "./task.service.js";
import { success } from "zod";
import { CreateTaskType, GetTasksType, TaskIdType } from "./task.validation.js";
import { request } from "node:http";

export async function createTaskController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data = res.locals.validatedbody as CreateTaskType;

    const task = await createTaskService(data);

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
}

export async function getTasksController(req: Request, res: Response, next: NextFunction) {
  const query = req.query;
  try {
    const query = res.locals.validatedquery as GetTasksType;
    const tasks = await getTasksService(query);
    res.status(200).json({
      success: true,
      data: tasks,
    })
  }
  catch (error) {
    next(error);
  }
}

export async function getTaskByIdController(req: Request, res: Response, next: NextFunction) {
  try {
    const id = res.locals.validatedquery as TaskIdType;
    const task = await getTaskById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    res.status(200).json({
      success: true,
      data: task,
    })
  }
  catch (error) {
    next(error);
  }
}

export async function updateTaskController(req: Request, res: Response, next: NextFunction) {
  try {
    const data = res.locals.validatedbody;
    const id = res.locals.validatedquery;
    const task = await updateTaskService(data, id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    res.status(200).json({
      success: true,
      data: task,
    })
  }
  catch (error) {
    next(error);
  }
}

export async function deleteTaskController(req: Request, res: Response, next: NextFunction) {
  try {
    const id = res.locals.validatedquery as TaskIdType;
    const task = await deleteTaskService(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    res.status(204).send();
  }
  catch (error) {
    next(error);
  }
}
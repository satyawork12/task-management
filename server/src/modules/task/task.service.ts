import { CreateTaskType, GetTasksType, TaskIdType, UpdateTaskType } from "./task.validation.js";
import { prisma } from "../../lib/prisma.js"
import { exactOptional, regex } from "zod";
import { SortOrder } from "../../generated/prisma/internal/prismaNamespace.js";

export async function createTaskService(data: CreateTaskType) {
    const { dueDate, ...rest } = data;
    const task = await prisma.task.create({
        data: {
            ...rest,
            ...(dueDate ? { dueDate: new Date(dueDate) } : {})
        }
    })
    return task;
}

export async function getTasksService(query: GetTasksType) {
    const { page, limit } = query;
    const { status, priority, search, sortBy, order } = query;
    const skip = (page - 1) * limit;
    const where = {
        ...(status ? { status } : {}),
        ...(priority ? { priority } : {}),
        ...(search ? { title: { contains: search } } : {}),

    };
    const [tasks, totalTasks] = await Promise.all([
        prisma.task.findMany({
            where,
            orderBy: {
                [sortBy]: order
            },
            take: limit,
            skip: skip,
        }),
        prisma.task.count({
            where,
        })
    ])
    const totalPages = Math.ceil(totalTasks / limit);
    return {
        tasks,
        pagination: {
            totalTasks,
            page,
            limit,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        }
    };
}

export async function getTaskById(id: TaskIdType) {
    const task = await prisma.task.findUnique({
        where: { id },
    })
    return task;
}

export async function updateTaskService(data: UpdateTaskType, id: TaskIdType) {
    const {dueDate , ...rest} = data;
    const task = await prisma.task.update({
       where : {id},
       data : {
        rest,
        ...(dueDate && {dueDate : new Date(dueDate)}),
       },

    })
    return task ;
}

export async function deleteTaskService(id:TaskIdType) {
    const task = await prisma.task.delete({
        where : {id}
    })
    return task;
}
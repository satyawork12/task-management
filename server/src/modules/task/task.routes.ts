import { Router } from "express"
import { validateMiddleware } from "../../middlewares/validation.middleware.js";
import { createTaskSchema, getTasksSchema, taskIdSchema, updateTaskSchema } from "./task.validation.js"
import { createTaskController, getTaskByIdController, getTasksController, updateTaskController, deleteTaskController } from "./task.controller.js";

const router = Router();

router.post('/', validateMiddleware(createTaskSchema), createTaskController);

router.get("/", validateMiddleware(getTasksSchema, "query"), getTasksController);

router.get("/:id", validateMiddleware(taskIdSchema, "query"), getTaskByIdController);

router.patch("/:id", validateMiddleware(taskIdSchema), validateMiddleware(updateTaskSchema), updateTaskController);

router.delete("/:id", validateMiddleware(taskIdSchema, "query"), deleteTaskController);

export default router;
import { Router } from "express"
import { validateMiddleware } from "../../middlewares/validation.middleware.js";
import { createTaskSchema, getTasksSchema, taskIdSchema, updateTaskSchema } from "./task.validation.js"
import { createTaskController, getTaskByIdController, getTasksController, updateTaskController, deleteTaskController } from "./task.controller.js";

const router = Router();

router.post('/', validateMiddleware(createTaskSchema), createTaskController);

router.get("/", validateMiddleware(getTasksSchema, "query"), getTasksController);

router.get("/:id", validateMiddleware(taskIdSchema, "params"), getTaskByIdController);

router.patch("/:id", validateMiddleware(taskIdSchema, "params"), validateMiddleware(updateTaskSchema, "body"), updateTaskController);

router.delete("/:id", validateMiddleware(taskIdSchema, "params"), deleteTaskController);

export default router;
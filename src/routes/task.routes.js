import { Router } from "express";
import { verifyJWT, validateProjectPermission } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/multer.middleware.js";
import { validate } from "../middleware/validator.middleware.js";
import { 
    createTaskValidator, 
    updateTaskValidator, 
    createSubtaskValidator, 
    updateSubtaskValidator 
} from "../validators/index.js";
import {
    createSubTask,
    createTask,
    deleteSubTask,
    deleteTask,
    getTaskById,
    getTasks,
    updateSubTask,
    updateTask
} from "../controllers/task.controllers.js";

const router = Router();

router.use(verifyJWT);


router.route("/:projectId")
    .get(
        validateProjectPermission(["admin", "project_admin", "member"]),
        getTasks
    )
    .post(
        validateProjectPermission(["admin", "project_admin"]),
        upload.array("attachments", 5),
        createTaskValidator(),
        validate,
        createTask
    );

router.route("/:projectId/t/:taskId")
    .get(
        validateProjectPermission(["admin", "project_admin", "member"]),
        getTaskById
    )
    .put(
        validateProjectPermission(["admin", "project_admin"]),
        upload.array("attachments", 5),
        updateTaskValidator(),
        validate,
        updateTask
    )
    .delete(
        validateProjectPermission(["admin", "project_admin"]),
        deleteTask
    );

router.route("/:projectId/t/:taskId/subtasks")
    .post(
        validateProjectPermission(["admin", "project_admin"]),
        createSubtaskValidator(),
        validate,
        createSubTask
    );

router.route("/:projectId/st/:subTaskId")
    .put(
        validateProjectPermission(["admin", "project_admin", "member"]),
        updateSubtaskValidator(),
        validate,
        updateSubTask
    )
    .delete(
        validateProjectPermission(["admin", "project_admin"]),
        deleteSubTask
    );

export default router;
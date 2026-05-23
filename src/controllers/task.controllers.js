import { User } from "../models/users.model.js";
import { Project } from "../models/project.models.js";
import { Task } from "../models/task.model.js";
import { Subtask } from "../models/subtask.model.js";
import {ApiResponce} from "../utils/api-Responce.js";
import {ApiError} from "../utils/api-Errors.js";
import { asyncHandler } from "../utils/async-handler.js";
import mongoose from "mongoose";
import { UserRolesEnum } from "../utils/constants.js";

const getTasks = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const project = await Project.findById(projectId);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  const tasks = await Task.find({
    project: new mongoose.Types.ObjectId(projectId),
  }).populate("assignedTo", "avatar username fullName");

  return res
    .staus(201)
    .json(new ApiResponse(201, tasks, "Task fetched successfully"));
});

const createTask = asyncHandler(async (req, res) => {
  const { title, description, assignedTo, status } = req.body;
  const { projectId } = req.params;
  const project = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  const files = req.files || [];

  const attachments = files.map((file) => {
    return {
      url: `${process.env.SERVER_URL}/images/${file.originalname}`,
      mimetype: file.mimetype,
      size: file.size,
    };
  });

  const task = await Task.create({
    title,
    description,
    project: new mongoose.Types.ObjectId(projectId),
    assignedTo: assignedTo
      ? new mongoose.Types.ObjectId(assignedTo)
      : undefined,
    status,
    assignedBy: new mongoose.Types.ObjectId(req.user._id),
    attachments,
  });

  return res
    .staus(201)
    .json(new ApiResponse(201, task, "Task created successfully"));
});

const getTaskById = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  const task = await Task.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(taskId),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "assignedTo",
        foreignField: "_id",
        as: "assignedTo",
        pipeline: [
          {
            _id: 1,
            username: 1,
            fullName: 1,
            avatar: 1,
          },
        ],
      },
    },
    {
      $lookup: {
        from: "subtasks",
        localField: "_id",
        foreignField: "task",
        as: "subtasks",
        pipeline: [
          {
            $lookup: {
              from: "users",
              localField: "createdBy",
              foreignField: "_id",
              as: "createdBy",
              pipeline: [
                {
                  $project: {
                    _id: 1,
                    username: 1,
                    fullName: 1,
                    avatar: 1,
                  },
                },
              ],
            },
          },
          {
            $addFields: {
              createdBy: {
                $arrayElemAt: ["$createdBy", 0],
              },
            },
          },
        ],
      },
    },
    {
      $addFields: {
        assignedTo: {
          $arrayElemAt: ["$assignedTo", 0],
        },
      },
    },
  ]);

  if (!task || task.length === 0) {
    throw new ApiError(404, "Task not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, task[0], "Task fetched successfully"));
});

const updateTask = asyncHandler(async (req,res) => {
   const { taskId } = req.params;
  const { title, description, assignedTo, status } = req.body;
 
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, "Task not found");
  }
 
  const files = req.files || [];
 
  const newAttachments = files.map((file) => ({
    url: `${process.env.SERVER_URL}/images/${file.originalname}`,
    mimetype: file.mimetype,
    size: file.size,
  }));
 
  const updatedTask = await Task.findByIdAndUpdate(
    taskId,
    {
      $set: {
        title: title ?? task.title,
        description: description ?? task.description,
        assignedTo: assignedTo
          ? new mongoose.Types.ObjectId(assignedTo)
          : task.assignedTo,
        status: status ?? task.status,
        attachments:
          newAttachments.length > 0
            ? [...task.attachments, ...newAttachments]
            : task.attachments,
      },
    },
    { new: true }
  ).populate("assignedTo", "avatar username fullName");
 
  return res
    .status(200)
    .json(new ApiResponse(200, updatedTask, "Task updated successfully"));
});

const deleteTask = asyncHandler(async (req,res) => {
    const { taskId } = req.params;
 
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, "Task not found");
  }
 
  // Delete all subtasks belonging to this task first
  await Subtask.deleteMany({ task: new mongoose.Types.ObjectId(taskId) });
 
  await Task.findByIdAndDelete(taskId);
 
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Task deleted successfully"));
});

const createSubTask = asyncHandler(async (req,res) => {
   const { taskId } = req.params;
  const { title } = req.body;
 
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, "Task not found");
  }
 
  const subtask = await Subtask.create({
    title,
    task: new mongoose.Types.ObjectId(taskId),
    createdBy: new mongoose.Types.ObjectId(req.user._id),
  });
 
  return res
    .status(201)
    .json(new ApiResponse(201, subtask, "Subtask created successfully"));
});

const updateSubTask = asyncHandler(async (req,res) => {
    const { subtaskId } = req.params;
  const { title, isCompleted } = req.body;
 
  const subtask = await Subtask.findById(subtaskId);
  if (!subtask) {
    throw new ApiError(404, "Subtask not found");
  }
 
  const updatedSubtask = await Subtask.findByIdAndUpdate(
    subtaskId,
    {
      $set: {
        title: title ?? subtask.title,
        isCompleted: isCompleted ?? subtask.isCompleted,
      },
    },
    { new: true }
  );
 
  return res
    .status(200)
    .json(new ApiResponse(200, updatedSubtask, "Subtask updated successfully"));
});

const deleteSubTask = asyncHandler(async (req,res) => {
   const { subtaskId } = req.params;
 
  const subtask = await Subtask.findById(subtaskId);
  if (!subtask) {
    throw new ApiError(404, "Subtask not found");
  }
 
  await Subtask.findByIdAndDelete(subtaskId);
 
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Subtask deleted successfully"));
});

export{
    createSubTask,
    createTask,
    deleteSubTask,
    deleteTask,
    getTaskById,
    getTasks,
    updateSubTask,
    updateTask
}
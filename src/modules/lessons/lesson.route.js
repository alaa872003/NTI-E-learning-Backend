import express from "express";
import * as LessonController from "./lesson.controller.js";
import { authentication } from "../../middlewares/authentication.middleware.js";

const lessonRouter = express.Router();

lessonRouter.post("",authentication,LessonController.createLesson);

lessonRouter.get("",LessonController.getLessons);

lessonRouter.get("/:id",LessonController.getLessonById);

lessonRouter.put("/:id",authentication,LessonController.updateLesson);

lessonRouter.delete("/:id",authentication,LessonController.deleteLesson);

export default lessonRouter;
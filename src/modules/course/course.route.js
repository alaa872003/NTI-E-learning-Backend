import express from "express";
import * as CourseController from "./course.controller.js";
import { authentication } from "../../middlewares/authentication.middleware.js";
import { authorization } from "../../middlewares/authorization.middleware.js";

const courseRouter = express.Router();


// Create Course
courseRouter.post("",authentication,authorization("instructor", "admin"),CourseController.createCourse);


// Get All Courses
courseRouter.get("",authentication,CourseController.getCourses);


// Get Course By ID
courseRouter.get("/:id",authentication,CourseController.getCourseById);


// Update Course
courseRouter.put("/:id",authentication,authorization("instructor", "admin"),CourseController.updateCourse);


// Delete Course
courseRouter.delete("/:id",authentication,authorization("admin"),CourseController.deleteCourse);


export default courseRouter;
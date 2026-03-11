import * as CourseService from "../course/service/course.service.js";
import { successResponse } from "../../utils/APIResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

// Create Course
export const createCourse = asyncHandler(async (req, res) => {

  const course = await CourseService.createCourse(req.body, req.user.userId);

  res.status(201).json(
    successResponse(course, "Course created successfully")
  );
});


// Get All Courses
export const getCourses = asyncHandler(async (req, res) => {

  const courses = await CourseService.getCourses();

  res.json(
    successResponse(courses, "Courses retrieved successfully")
  );
});


// Get Course By ID
export const getCourseById = asyncHandler(async (req, res) => {

  const course = await CourseService.getCourseById(req.params.id);

  res.json(
    successResponse(course, "Course retrieved successfully")
  );
});


// Update Course
export const updateCourse = asyncHandler(async (req, res) => {

  const course = await CourseService.updateCourse(
    req.params.id,
    req.body
  );

  res.json(
    successResponse(course, "Course updated successfully")
  );
});


// Delete Course
export const deleteCourse = asyncHandler(async (req, res) => {

  const course = await CourseService.deleteCourse(req.params.id);

  res.json(
    successResponse(course, "Course deleted successfully")
  );
});
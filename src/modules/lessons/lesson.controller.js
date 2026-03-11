import * as LessonService from "./service/lesson.service.js";
import { successResponse } from "../../utils/APIResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";


// Create Lesson
export const createLesson = asyncHandler(async (req, res) => {

  const lesson = await LessonService.createLesson(req.body);

  res.status(201).json(
    successResponse(lesson, "Lesson created successfully")
  );
});


// Get All Lessons
export const getLessons = asyncHandler(async (req, res) => {

  const lessons = await LessonService.getLessons();

  res.json(
    successResponse(lessons, "Lessons retrieved successfully")
  );
});


// Get Lesson By ID
export const getLessonById = asyncHandler(async (req, res) => {

  const lesson = await LessonService.getLessonById(req.params.id);

  res.json(
    successResponse(lesson, "Lesson retrieved successfully")
  );
});


// Update Lesson
export const updateLesson = asyncHandler(async (req, res) => {

  const lesson = await LessonService.updateLesson(
    req.params.id,
    req.body
  );

  res.json(
    successResponse(lesson, "Lesson updated successfully")
  );
});


// Delete Lesson
export const deleteLesson = asyncHandler(async (req, res) => {

  const lesson = await LessonService.deleteLesson(req.params.id);

  res.json(
    successResponse(lesson, "Lesson deleted successfully")
  );
});
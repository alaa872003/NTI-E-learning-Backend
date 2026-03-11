import Lesson from "../../../DB/models/lesson.model.js";
import Course from "../../../DB/models/course.model.js";
import { createNotFoundError } from "../../../utils/APIErrors.js";

// Create Lesson
export const createLesson = async (data) => {

  const course = await Course.findById(data.course);

  if (!course) {
    throw createNotFoundError("Course not found");
  }

  const lesson = await Lesson.create(data);

  return lesson;
};


// Get All Lessons
export const getLessons = async () => {

  const lessons = await Lesson.find()
    .populate("course", "title slug");

  return lessons;
};


// Get Lesson By ID
export const getLessonById = async (id) => {

  const lesson = await Lesson.findById(id)
    .populate("course", "title slug");

  if (!lesson) {
    throw createNotFoundError("Lesson not found");
  }

  return lesson;
};


// Update Lesson
export const updateLesson = async (id, data) => {

  const lesson = await Lesson.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );

  if (!lesson) {
    throw createNotFoundError("Lesson not found");
  }

  return lesson;
};


// Delete Lesson
export const deleteLesson = async (id) => {

  const lesson = await Lesson.findByIdAndDelete(id);

  if (!lesson) {
    throw createNotFoundError("Lesson not found");
  }

  return lesson;
};
import Course from "../../../DB/models/course.model.js";
import { createNotFoundError } from "../../../utils/APIErrors.js";

// Create Course
export const createCourse = async (data, userId) => {

  const course = await Course.create({
    ...data,
    instructor: userId
  });

  return course;
};


// Get All Courses
export const getCourses = async () => {

  const courses = await Course.find({ isActive: true })
    .populate("instructor", "firstName lastName email");

  return courses;
};


// Get Course By ID
export const getCourseById = async (id) => {

  const course = await Course.findById(id)
    .populate("instructor", "firstName lastName email");

  if (!course) {
    throw createNotFoundError("course not found");
  }

  return course;
};


// Update Course
export const updateCourse = async (id, data) => {

  const course = await Course.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );

  if (!course) {
    throw createNotFoundError("course not found");
  }

  return course;
};


// Delete Course (Soft Delete)
export const deleteCourse = async (id) => {

  const course = await Course.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );

  if (!course) {
    throw createNotFoundError("course not found");
  }

  return course;
};
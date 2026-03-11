import Enrollment from '../../../DB/models/enrollment.model.js';
import User from '../../../DB/models/user.model.js';
import Course from '../../../DB/models/course.model.js';
import { createNotFoundError, createConflictError } from '../../../utils/APIErrors.js';

export const createEnrollment = async (studentId, courseId) => {
  const student = await User.findById(studentId);
  if (!student) throw createNotFoundError('Student not found');

  const course = await Course.findById(courseId);
  if (!course) throw createNotFoundError('Course not found');

  const existing = await Enrollment.findOne({ student: studentId, course: courseId });
  if (existing) throw createConflictError('Student already enrolled in this course');

  const enrollment = await Enrollment.create({
    student: studentId,
    course: courseId,
  });

  return enrollment;
};

export const getAllEnrollments = async () => {
  const enrollments = await Enrollment.find()
    .populate('student', 'firstName lastName email')
    .populate('course', 'title');

  return enrollments;
};

export const deleteEnrollment = async (id) => {
  const enrollment = await Enrollment.findByIdAndDelete(id);
  if (!enrollment) throw createNotFoundError('Enrollment not found');

  return enrollment;
};




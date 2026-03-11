
import * as EnrollmentService from './service/enrollment.service.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { successResponse } from '../../utils/APIResponse.js'; 

export const createEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await EnrollmentService.createEnrollment(
    req.user.userId, 
    req.body.course  
  );

  res.json(successResponse(enrollment, 'Enrollment created successfully'));
});

export const getAllEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await EnrollmentService.getAllEnrollments();

  res.json(successResponse(enrollments, 'Enrollments retrieved successfully'));
});

export const deleteEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await EnrollmentService.deleteEnrollment(req.params.id);

  res.json(successResponse(enrollment, 'Enrollment deleted successfully'));
});
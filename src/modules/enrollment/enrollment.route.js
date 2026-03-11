import express from 'express';
import * as EnrollmentController from './enrollment.controller.js';
import { authentication } from '../../middlewares/authentication.middleware.js';
import { authorization } from '../../middlewares/authorization.middleware.js';
import { ValidationRequest } from '../../middlewares/validation.middleware.js';
import { createEnrollmentSchema } from './validation/enrollment.validation.js';

const router = express.Router();

// Student enroll in a course
router.post(
  '',
  authentication,
  authorization('student'),
  ValidationRequest(createEnrollmentSchema ),
  EnrollmentController.createEnrollment
);

// Get all enrollments (Admin only)
router.get(
  '',
  authentication,
  authorization('admin'),
  EnrollmentController.getAllEnrollments
);

// Delete enrollment (Admin only)
router.delete(
  '/:id',
  authentication,
  authorization('admin'),
  EnrollmentController.deleteEnrollment
);

export default router;
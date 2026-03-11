export const createEnrollmentSchema = Joi.object({
  course: Joi.string().required(),
});
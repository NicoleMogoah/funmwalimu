import Joi from 'joi';

export const validateExamRequest = (data) => {
  const schema = Joi.object({
    topics: Joi.array().items(Joi.string().required()).min(1).required(),
    questionCount: Joi.number().min(5).max(50).required(),
    userId: Joi.string().required(),
    curriculum: Joi.string().valid('cbc', '844').required()
  });

  return schema.validate(data);
};

const Joi = require('joi');

module.exports = Joi.object({
  name: Joi.string()
    .trim()                     // remove whitespace
    .min(1)                     // must have at least 1 character after trim
    .required()
    .messages({
      'string.base': 'Name must be text.',
      'string.empty': 'Name cannot be empty.',
      'string.min': 'Name cannot be blank.',
      'any.required': 'Name is required.'
    }),
  category: Joi.string()
    .trim()
    .min(1)
    .required()
    .messages({
      'string.empty': 'Category is required.',
      'any.required': 'Category is required.'
    }),
  description: Joi.string().allow('').optional()
});

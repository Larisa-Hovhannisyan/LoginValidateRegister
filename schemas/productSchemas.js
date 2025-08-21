const Joi = require('joi');

const productCreateSchema = Joi.object({
  name: Joi.string().trim().min(1).required(),
  price: Joi.number().positive().precision(2).required(),
  description: Joi.string().trim().allow('').default(''),
});

const productUpdateSchema = Joi.object({
  name: Joi.string().trim().min(1),
  price: Joi.number().positive().precision(2),
  description: Joi.string().trim().allow(''),
}).min(1);

module.exports = { productCreateSchema, productUpdateSchema };

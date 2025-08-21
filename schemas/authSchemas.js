const Joi = require('joi');
const nameRegex = /^[A-Z][a-zA-Z\s'-]*$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{5,}$/;

const registerSchema = Joi.object({
  name: Joi.string().pattern(nameRegex)
    .message('Name must start with uppercase and contain only letters/spaces.')
    .required(),
  age: Joi.number().integer().min(18).max(65).required(),
  email: Joi.string().email().required(),
  password: Joi.string().pattern(passwordRegex)
    .message('Password must be ≥5 chars, include one uppercase & one symbol.')
    .required(),
  role: Joi.string().valid('user', 'admin').default('user'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };


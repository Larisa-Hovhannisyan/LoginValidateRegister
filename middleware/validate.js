const { registerSchema, loginSchema } = require('../schemas/authSchemas');
const { productCreateSchema, productUpdateSchema } = require('../schemas/productSchemas');

function validateRegister(req, res, next) {
  const { error, value } = registerSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const msg = error.details.map(d => d.message).join('<br>');
    return res.status(400).send(msg, '/register');
  }
  req.validated = value;
  next();
}

function validateLogin(req, res, next) {
  const { error, value } = loginSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const msg = error.details.map(d => d.message).join('<br>');
    return res.status(400).send(msg, '/login');
  }
  req.validated = value;
  next();
}

function validateProductCreate(req, res, next) {
  const { error, value } = productCreateSchema.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ error: error.details.map(d => d.message) });
  req.validated = value;
  next();
}

function validateProductUpdate(req, res, next) {
  const { error, value } = productUpdateSchema.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ error: error.details.map(d => d.message) });
  req.validated = value;
  next();
}

module.exports = {
  validateRegister,
  validateLogin,
  validateProductCreate,
  validateProductUpdate,
};


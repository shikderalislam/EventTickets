import express from 'express';
import { register, login, refresh } from '../controllers/authController.js';
import { registerSchema, loginSchema, refreshTokenSchema } from '../utils/validation.js';

const router = express.Router();

const validateRequest = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.errors[0]?.message || 'Validation error',
    });
  }
};

router.post('/register', validateRequest(registerSchema), register);
router.post('/login', validateRequest(loginSchema), login);
router.post('/refresh', validateRequest(refreshTokenSchema), refresh);

export default router;

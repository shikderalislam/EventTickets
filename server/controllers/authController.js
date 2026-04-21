import User from '../models/User.js';
import { getDatabaseStatus } from '../config/database.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/generateTokens.js';
import { AppError } from '../utils/errorHandler.js';
import {
  comparePassword as compareDevPassword,
  createUser as createDevUser,
  findUserByEmail as findDevUserByEmail,
  findUserById as findDevUserById,
} from '../services/devAuthStore.js';

const serializeUser = (user) => ({
  id: user._id?.toString?.() || user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email.toLowerCase();

    if (getDatabaseStatus()) {
      const userExists = await User.findOne({ email: normalizedEmail });
      if (userExists) {
        throw new AppError('Email already registered', 400);
      }

      const user = await User.create({
        name,
        email: normalizedEmail,
        password,
        role: 'User',
      });

      const accessToken = generateAccessToken(user._id, user.role);
      const refreshToken = generateRefreshToken(user._id);

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: serializeUser(user),
          accessToken,
          refreshToken,
        },
      });
    }

    const userExists = await findDevUserByEmail(normalizedEmail);
    if (userExists) {
      throw new AppError('Email already registered', 400);
    }

    const user = await createDevUser({
      name,
      email: normalizedEmail,
      password,
      role: 'User',
    });

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully (offline mode)',
      data: {
        user: serializeUser(user),
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email.toLowerCase();

    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }

    if (getDatabaseStatus()) {
      const user = await User.findOne({ email: normalizedEmail }).select('+password');
      if (!user || !(await user.comparePassword(password))) {
        throw new AppError('Invalid credentials', 401);
      }

      const accessToken = generateAccessToken(user._id, user.role);
      const refreshToken = generateRefreshToken(user._id);

      return res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: serializeUser(user),
          accessToken,
          refreshToken,
        },
      });
    }

    const user = await findDevUserByEmail(normalizedEmail);
    if (!user || !(await compareDevPassword(password, user.passwordHash))) {
      throw new AppError('Invalid credentials', 401);
    }

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);

    res.json({
      success: true,
      message: 'Login successful (offline mode)',
      data: {
        user: serializeUser(user),
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new AppError('Refresh token is required', 400);
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = getDatabaseStatus()
      ? await User.findById(decoded.userId)
      : await findDevUserById(decoded.userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    const userId = user._id?.toString?.() || user.id;
    const accessToken = generateAccessToken(userId, user.role);
    const newRefreshToken = generateRefreshToken(userId);

    res.json({
      success: true,
      message: 'Token refreshed',
      data: {
        accessToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

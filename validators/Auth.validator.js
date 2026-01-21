import { check } from 'express-validator';
import expressJwt from 'express-jwt';
import User from '../models/user.model.js';
import UserRoles from '../config/UserRoles.js';
import { PASSWORD_MIN_LENGTH } from '../config/constants.js';

export const auth_register_validator = [
  check('full_name')
    .trim()
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ min: 2 })
    .withMessage('Full name must be at least 2 characters'),
  check('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Email must be valid').normalizeEmail(),
  check('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: PASSWORD_MIN_LENGTH })
    .withMessage(`Password must be at least ${PASSWORD_MIN_LENGTH} characters`)
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain uppercase, lowercase, and numbers'),
];

export const auth_login_validator = [
  check('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Email must be valid').normalizeEmail(),
  check('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: PASSWORD_MIN_LENGTH })
    .withMessage(`Password must be at least ${PASSWORD_MIN_LENGTH} characters`),
];

export const requireSignin = expressJwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256'],
  userProperty: 'auth',
});

export const auth_middleware = async (req, res, next) => {
  try {
    // GET USER_ID IN REQ FROM JWT
    const auth_id = req?.auth?._id;
    if (!auth_id) {
      return res.status(422).json({
        success: false,
        error: 'Action requires authentication',
      });
    }

    // GET USER BY ID
    const user = await User.findById(auth_id);
    if (!user) {
      return res.status(422).json({
        success: false,
        error: 'User not found',
      });
    }

    // SET USER TO REQUEST
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(422).json({
      success: false,
      error: 'Authentication failed',
    });
  }
};

export const admin_middleware = async (req, res, next) => {
  // GET USER_ID IN REQ FROM JWT
  const admin_id = req?.auth?._id;
  if (admin_id) {
    // GET USER BY ID
    const user = await User.findById(admin_id);
    if (user) {
      // CHECK USER ROLE WHETHER IF IT IS ADMIN OR NOT
      if (user.role !== UserRoles.Admin) {
        res.status(422).json({ error: 'You are not Authorized!' });
      } else {
        // SET USER TO REQUEST
        req.admin = user;
        next();
      }
    } else {
      // USER NOT FOUND
      res.status(422).json({ error: 'User Not Found!' });
    }
  } else {
    // JWT ID NOT FOUND
    res.status(422).json({ error: 'Action Requires Authentication!' });
  }
};

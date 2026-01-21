import User from '../models/user.model.js';
import shortId from 'shortid';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import UserRoles from '../config/UserRoles.js';

dotenv.config();

// Constants
const JWT_EXPIRY = '7d';
const COOKIE_EXPIRY = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

class AuthController {
  /**
   * Register a new user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  register = async (req, res) => {
    try {
      const { full_name, email, password } = req.body;

      // Check if email already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'Email already registered',
        });
      }

      // Generate unique username
      const username = shortId.generate();
      const profile = `${process.env.CLIENT_URL}/profile/${username}`;

      // Create new user
      const newUser = new User({
        full_name,
        email,
        password,
        profile,
        username,
        role: UserRoles.User,
      });

      // Save user to database
      const savedUser = await newUser.save();
      const { _id, username: savedUsername, email: savedEmail, role, photo } = savedUser;

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        user: {
          _id,
          full_name,
          username: savedUsername,
          email: savedEmail,
          role,
          photo,
        },
      });
    } catch (error) {
      console.error('Registration error:', error);

      // Handle duplicate key error
      if (error.code === 11000) {
        const field = Object.keys(error.keyPattern)[0];
        return res.status(409).json({
          success: false,
          error: `This ${field} is already registered`,
        });
      }

      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to register user',
      });
    }
  };

  /**
   * Login user with email and password
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  login = async (req, res) => {
    try {
      const { email, password } = req.body;

      // Find user by email
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password',
        });
      }

      // Authenticate password
      if (!user.authenticate(password)) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password',
        });
      }

      // Generate JWT token
      const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: JWT_EXPIRY });

      // Set secure cookie (same expiry as token)
      const isProduction = process.env.NODE_ENV === 'production';
      res.cookie('token', token, {
        httpOnly: true,
        secure: isProduction, // HTTPS only in production
        sameSite: 'strict',
        maxAge: COOKIE_EXPIRY,
      });

      const { _id, username, full_name, role, photo } = user;
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        user: { _id, username, full_name, email, role, photo },
      });
    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to login',
      });
    }
  };

  /**
   * Logout user
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  logout = async (req, res) => {
    try {
      res.clearCookie('token');
      return res.status(200).json({
        success: true,
        message: 'Logged out successfully',
      });
    } catch (error) {
      console.error('Logout error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to logout',
      });
    }
  };
}

export default new AuthController();

// Authentication constants
export const JWT_EXPIRY = '7d';
export const COOKIE_EXPIRY = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

// Validation constants
export const PASSWORD_MIN_LENGTH = 8;
export const USERNAME_MIN_LENGTH = 3;

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
};

// Error messages
export const ERROR_MESSAGES = {
  EMAIL_ALREADY_REGISTERED: 'Email already registered',
  EMAIL_REQUIRED: 'Email is required',
  PASSWORD_REQUIRED: 'Password is required',
  INVALID_EMAIL_PASSWORD: 'Invalid email or password',
  USER_NOT_FOUND: 'User not found',
  AUTHENTICATION_REQUIRED: 'Authentication required',
  INTERNAL_SERVER_ERROR: 'Internal server error',
};

// Success messages
export const SUCCESS_MESSAGES = {
  REGISTRATION_SUCCESS: 'User registered successfully',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logged out successfully',
  OPERATION_SUCCESS: 'Operation completed successfully',
};

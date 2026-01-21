/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - true if valid, false otherwise
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} - { isValid: boolean, message: string }
 */
export const validatePassword = (password) => {
  if (!password || password.length < 8) {
    return { isValid: false, message: 'Password must be at least 8 characters' };
  }
  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'Password must contain lowercase letters' };
  }
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Password must contain uppercase letters' };
  }
  if (!/\d/.test(password)) {
    return { isValid: false, message: 'Password must contain numbers' };
  }
  return { isValid: true, message: 'Password is valid' };
};

/**
 * Sanitize user object (remove sensitive fields)
 * @param {Object} user - User object from database
 * @returns {Object} - Sanitized user object
 */
export const sanitizeUser = (user) => {
  const { _id, full_name, username, email, role, photo, profile } = user;
  return {
    _id,
    full_name,
    username,
    email,
    role,
    photo,
    profile,
  };
};

/**
 * Format error response
 * @param {string} message - Error message
 * @param {Object} details - Additional error details
 * @returns {Object} - Formatted error object
 */
export const formatError = (message, details = {}) => {
  return {
    success: false,
    error: message,
    ...(Object.keys(details).length > 0 && { details }),
  };
};

/**
 * Format success response
 * @param {string} message - Success message
 * @param {Object} data - Response data
 * @returns {Object} - Formatted success object
 */
export const formatSuccess = (message, data = {}) => {
  return {
    success: true,
    message,
    ...(Object.keys(data).length > 0 && { data }),
  };
};

/**
 * Check if string is valid MongoDB ObjectId
 * @param {string} id - ID to validate
 * @returns {boolean} - true if valid ObjectId
 */
export const isValidObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

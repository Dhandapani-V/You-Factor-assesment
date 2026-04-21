// Validation function for username - prevents special characters
export const validateUsername = (username) => {
  // Regular expression to check for special characters
  // Allows only letters (a-z, A-Z), numbers (0-9), and underscore (_)
  const specialCharRegex = /^[a-zA-Z0-9_]+$/;
  
  if (!username || username.trim() === '') {
    return 'Username is required';
  }
  
  if (!specialCharRegex.test(username)) {
    return 'Username cannot contain special characters (only letters, numbers, and underscore allowed)';
  }
  
  return '';
};

// Validation function for password
export const validatePassword = (password) => {
  if (!password || password.trim() === '') {
    return 'Password is required';
  }
  
  return '';
};

// Login credentials validation
export const validateLoginCredentials = (username, password) => {
  const validUsername = 'youfactors';
  const validPassword = 'you@1234';
  
  if (username !== validUsername) {
    return 'User not available';
  }
  
  if (password !== validPassword) {
    return 'Invalid password';
  }
  
  return '';
};
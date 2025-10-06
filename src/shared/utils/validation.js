export const validation = {
  email: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return {
      isValid: emailRegex.test(email),
      message: emailRegex.test(email) ? '' : 'Please enter a valid email address'
    };
  },

  username: (username) => {
    if (!username || username.trim().length === 0) {
      return {
        isValid: false,
        message: 'Username is required'
      };
    }
    
    if (username.trim().length < 3) {
      return {
        isValid: false,
        message: 'Username must be at least 3 characters long'
      };
    }
    
    if (username.trim().length > 30) {
      return {
        isValid: false,
        message: 'Username must be no more than 30 characters long'
      };
    }
    
    // Allow letters, numbers, underscores, and hyphens
    const usernameRegex = /^[a-zA-Z0-9_-]+$/;
    if (!usernameRegex.test(username.trim())) {
      return {
        isValid: false,
        message: 'Username can only contain letters, numbers, underscores, and hyphens'
      };
    }
    
    return {
      isValid: true,
      message: ''
    };
  },

  password: (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    const isValid = password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers;
    
    let message = '';
    if (password.length < minLength) {
      message = `Password must be at least ${minLength} characters long`;
    } else if (!hasUpperCase) {
      message = 'Password must contain at least one uppercase letter';
    } else if (!hasLowerCase) {
      message = 'Password must contain at least one lowercase letter';
    } else if (!hasNumbers) {
      message = 'Password must contain at least one number';
    }
    
    return {
      isValid,
      message,
      strength: {
        hasMinLength: password.length >= minLength,
        hasUpperCase,
        hasLowerCase,
        hasNumbers,
        hasSpecialChar
      }
    };
  },

  required: (value, fieldName = 'Field') => {
    const isValid = value && value.toString().trim().length > 0;
    return {
      isValid,
      message: isValid ? '' : `${fieldName} is required`
    };
  },

  minLength: (value, minLength, fieldName = 'Field') => {
    const isValid = value && value.toString().length >= minLength;
    return {
      isValid,
      message: isValid ? '' : `${fieldName} must be at least ${minLength} characters long`
    };
  },

  maxLength: (value, maxLength, fieldName = 'Field') => {
    const isValid = !value || value.toString().length <= maxLength;
    return {
      isValid,
      message: isValid ? '' : `${fieldName} must be no more than ${maxLength} characters long`
    };
  },

  title: (title) => {
    const requiredCheck = validation.required(title, 'Title');
    if (!requiredCheck.isValid) return requiredCheck;
    
    const minLengthCheck = validation.minLength(title, 3, 'Title');
    if (!minLengthCheck.isValid) return minLengthCheck;
    
    const maxLengthCheck = validation.maxLength(title, 100, 'Title');
    if (!maxLengthCheck.isValid) return maxLengthCheck;
    
    return { isValid: true, message: '' };
  },

  content: (content) => {
    const maxLengthCheck = validation.maxLength(content, 10000, 'Content');
    return maxLengthCheck;
  }
};
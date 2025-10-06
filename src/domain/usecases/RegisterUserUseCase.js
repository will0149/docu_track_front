import { API_ENDPOINTS } from '../../shared/constants/apiEndpoints.js';
import { validation } from '../../shared/utils/validation.js';
import { jwtUtils } from '../../shared/utils/jwt.js';

export class RegisterUserUseCase {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async execute(username, email, password1, password2) {
    // Validate required fields
    if (!username || !email || !password1 || !password2) {
      throw new Error('All fields are required');
    }

    // Validate username
    const usernameValidation = validation.username(username);
    if (!usernameValidation.isValid) {
      throw new Error(usernameValidation.message);
    }

    // Validate email
    const emailValidation = validation.email(email);
    if (!emailValidation.isValid) {
      throw new Error(emailValidation.message);
    }

    // Validate password
    const passwordValidation = validation.password(password1);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.message);
    }

    // Validate password confirmation
    if (password1 !== password2) {
      throw new Error('Passwords do not match');
    }

    try {
      const response = await this.apiClient.post(API_ENDPOINTS.AUTH.REGISTER, {
        username,
        email,
        password1,
        password2
      });

      console.log('Registration response:', response);
      
      if (!response || (response.status !== 200 && response.status !== 201)) {
        throw new Error('Registration failed');
      }

      const { body } = response;
      
      // Check if tokens were returned (auto-login after registration)
      if (body && (body.access || body.token)) {
        const accessToken = body.access || body.token;
        const refreshToken = body.refresh || body.refresh_token;
        
        // Decode token to get user information
        const tokenPayload = jwtUtils.decodeToken(accessToken);
        const userId = tokenPayload?.user_id;
        
        // Create user object from registration data and token
        const user = {
          id: userId,
          username,
          email,
          name: username, // Use username as display name initially
          role: 'USER'
        };

        return {
          success: true,
          autoLogin: true,
          user,
          token: accessToken,
          refreshToken,
          message: 'Registration successful! You are now logged in.'
        };
      }

      // Return success without auto-login
      return {
        success: true,
        autoLogin: false,
        message: response.body?.message || 'Registration successful',
        user: {
          username,
          email
        }
      };
    } catch (error) {
      console.error('Error during registration:', error);
      
      if (error.message.includes('400')) {
        // Parse error response for specific field errors
        throw new Error('Registration failed. Please check your information.');
      }
      
      if (error.message.includes('409')) {
        throw new Error('Username or email already exists');
      }
      
      throw new Error(`Registration failed: ${error.message}`);
    }
  }
}
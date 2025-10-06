import { API_ENDPOINTS } from '../../shared/constants/apiEndpoints.js';

export class AuthenticateUserUseCase {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async execute(username, password) {
    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    if (username.trim().length < 3) {
      throw new Error('Username must be at least 3 characters long');
    }

    try {
      const response = await this.apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
        username,
        password
      });
      console.log('Authentication response:', response);
      
      if (!response || response.status !== 200 || !response.body) {
        throw new Error('Invalid response from server');
      }

      const { body } = response;
      
      if (!body.token && !body.access_token && !body.access) {
        throw new Error('No authentication token received');
      }

      // Create a basic user object with the username since we don't get user data in the response
      const user = {
        username: username,
        // These will be populated later or from token payload
        id: null,
        email: null,
        name: username,
        role: 'USER'
      };

      return {
        user,
        token: body.token || body.access_token || body.access,
        refreshToken: body.refresh_token
      };
    } catch (error) {
      console.error('Error during authentication:', error);
      if (error.message.includes('401') || error.message.includes('400')) {
        throw new Error('Invalid credentials');
      }
      throw new Error(`Login failed: ${error.message}`);
    }
  }
}
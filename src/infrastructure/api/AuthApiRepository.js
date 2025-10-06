export class AuthApiRepository {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  /**
   * User login
   * POST /user/login/
   * @param {Object} credentials - { username?, email?, password }
   * @returns {Promise<Object>} Login response with token
   */
  async login(credentials) {
    try {
      const response = await this.apiClient.post('/user/login/', credentials);
      return response;
    } catch (error) {
      throw new Error(`Login failed: ${error.message}`);
    }
  }

  /**
   * User registration
   * POST /user/register/
   * @param {Object} userData - { username, email, password1, password2 }
   * @returns {Promise<Object>} Registration response
   */
  async register(userData) {
    try {
      const response = await this.apiClient.post('/user/register/', userData);
      return response;
    } catch (error) {
      throw new Error(`Registration failed: ${error.message}`);
    }
  }

  /**
   * Refresh authentication token
   * POST /user/token/refresh/
   * @param {Object} refreshData - { refresh? } (optional, will use cookie if not provided)
   * @returns {Promise<Object>} { access, refresh? }
   */
  async refreshToken(refreshData = {}) {
    try {
      const response = await this.apiClient.post('/user/token/refresh/', refreshData);
      return response;
    } catch (error) {
      throw new Error(`Token refresh failed: ${error.message}`);
    }
  }

  /**
   * Verify authentication token
   * POST /user/token/verify/
   * @param {string} token - Token to verify
   * @returns {Promise<Object>} Verification response
   */
  async verifyToken(token) {
    try {
      const response = await this.apiClient.post('/user/token/verify/', { token });
      return response;
    } catch (error) {
      throw new Error(`Token verification failed: ${error.message}`);
    }
  }

  /**
   * Request password reset
   * POST /user/password/reset/
   * @param {string} email - User email
   * @returns {Promise<Object>} Reset request response
   */
  async requestPasswordReset(email) {
    try {
      const response = await this.apiClient.post('/user/password/reset/', { email });
      return response;
    } catch (error) {
      throw new Error(`Password reset request failed: ${error.message}`);
    }
  }

  /**
   * Confirm password reset
   * POST /user/password/reset/confirm/
   * @param {Object} resetData - { new_password1, new_password2, uid, token }
   * @returns {Promise<Object>} Reset confirmation response
   */
  async confirmPasswordReset(resetData) {
    try {
      const response = await this.apiClient.post('/user/password/reset/confirm/', resetData);
      return response;
    } catch (error) {
      throw new Error(`Password reset confirmation failed: ${error.message}`);
    }
  }

  /**
   * User logout
   * GET or POST /logout/
   * @returns {Promise<Object>} Logout response
   */
  async logout() {
    try {
      const response = await this.apiClient.post('/logout/', {});
      return response;
    } catch (error) {
      throw new Error(`Logout failed: ${error.message}`);
    }
  }
}

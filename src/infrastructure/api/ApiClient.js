class ApiClient {
  constructor(baseURL = 'http://localhost:8000') {
    this.baseURL = baseURL;
  }

  async request(method, endpoint, data = null) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      method,
      headers: {},
    };

    // Handle FormData vs JSON
    if (data instanceof FormData) {
      config.body = data;
      // Don't set Content-Type for FormData - browser will set it with boundary
    } else {
      config.headers['Content-Type'] = 'application/json';
      if (data) {
        config.body = JSON.stringify(data);
      }
    }

    // Exclude auth header for login and register endpoints
    const publicEndpoints = ['/user/login/', '/user/register/'];
    const isPublicEndpoint = publicEndpoints.some(ep => endpoint === ep);

    if (!isPublicEndpoint) {
      const token = localStorage.getItem('authToken');
      if (token) {
        // Remove quotes if present
        const cleanToken = token.replace(/^"|"$/g, '');
        console.log('Using token:', cleanToken);

        config.headers.Authorization = `Bearer ${cleanToken}`;
      }
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorData}`);
      }

      const responseData = await response.json();

      // Handle response format with body wrapper
      if (responseData.body) {
        return responseData.body;
      }

      // Handle Django REST framework response format
      if (responseData.data) {
        return responseData.data;
      }

      // Return the response as is if it doesn't have a wrapper
      return responseData;
    } catch (error) {
      if (error.message.includes('HTTP error!')) {
        throw error;
      }
      throw new Error(`API request failed: ${error.message}`);
    }
  }

  async get(endpoint) {
    return this.request('GET', endpoint);
  }

  async post(endpoint, data) {
    return this.request('POST', endpoint, data);
  }

  async put(endpoint, data) {
    return this.request('PUT', endpoint, data);
  }

  async patch(endpoint, data) {
    return this.request('PATCH', endpoint, data);
  }

  async delete(endpoint) {
    return this.request('DELETE', endpoint);
  }
}

export const apiClient = new ApiClient();
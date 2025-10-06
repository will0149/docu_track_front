export class ProcessApiRepository {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  /**
   * Create a new process
   * POST /api/operation-process/
   * @param {Object} processData - { title, details, state?, files?, generated_pdf? }
   * @returns {Promise<Object>} Created process
   */
  async create(processData) {
    try {
      const response = await this.apiClient.post('/api/operation-process/', processData);
      return response;
    } catch (error) {
      throw new Error(`Failed to create process: ${error.message}`);
    }
  }

  /**
   * List all processes (paginated)
   * GET /api/operation-process/list/
   * @param {number} page - Page number (optional)
   * @returns {Promise<Object>} { count, next, previous, results: Process[] }
   */
  async list(page = null) {
    try {
      const endpoint = page
        ? `/api/operation-process/list/?page=${page}`
        : '/api/operation-process/list/';
      const response = await this.apiClient.get(endpoint);
      return response;
    } catch (error) {
      throw new Error(`Failed to list processes: ${error.message}`);
    }
  }

  /**
   * Get a process by ID
   * GET /api/operation-process/{id}/
   * @param {string|number} id - Process ID
   * @returns {Promise<Object>} Process object
   */
  async getById(id) {
    try {
      const response = await this.apiClient.get(`/api/operation-process/${id}/`);
      return response;
    } catch (error) {
      if (error.message.includes('404')) {
        return null;
      }
      throw new Error(`Failed to get process: ${error.message}`);
    }
  }

  /**
   * Update process state
   * PATCH /api/operation-process/{id}/update-state/
   * @param {string|number} id - Process ID
   * @param {Object} stateData - Data to update state
   * @returns {Promise<Object>} Updated process
   */
  async updateState(id, stateData) {
    try {
      const response = await this.apiClient.patch(
        `/api/operation-process/${id}/update-state/`,
        stateData
      );
      return response;
    } catch (error) {
      throw new Error(`Failed to update process state: ${error.message}`);
    }
  }
}

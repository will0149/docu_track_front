import { User } from '../../domain/entities/User.js';
import { UserRepository } from '../../domain/repositories/UserRepository.js';

export class UserApiRepository extends UserRepository {
  constructor(apiClient) {
    super();
    this.apiClient = apiClient;
  }

  async findById(id) {
    try {
      const response = await this.apiClient.get(`/users/${id}`);
      const userData = response.data;
      
      return new User(
        userData.id,
        userData.email,
        userData.name,
        userData.role
      );
    } catch (error) {
      if (error.message.includes('404')) {
        return null;
      }
      throw new Error(`Failed to fetch user: ${error.message}`);
    }
  }

  async findByEmail(email) {
    try {
      const response = await this.apiClient.get(`/users?email=${email}`);
      const userData = response.data;
      
      if (!userData) {
        return null;
      }

      return new User(
        userData.id,
        userData.email,
        userData.name,
        userData.role
      );
    } catch (error) {
      if (error.message.includes('404')) {
        return null;
      }
      throw new Error(`Failed to fetch user: ${error.message}`);
    }
  }

  async save(user) {
    try {
      const userData = {
        email: user.email,
        name: user.name,
        role: user.role
      };

      let response;
      if (user.id) {
        response = await this.apiClient.put(`/users/${user.id}`, userData);
      } else {
        response = await this.apiClient.post('/users', userData);
      }
      
      return new User(
        response.data.id,
        response.data.email,
        response.data.name,
        response.data.role
      );
    } catch (error) {
      throw new Error(`Failed to save user: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      await this.apiClient.delete(`/users/${id}`);
      return true;
    } catch (error) {
      throw new Error(`Failed to delete user: ${error.message}`);
    }
  }

  async findAll() {
    try {
      const response = await this.apiClient.get('/users');
      
      return response.data.map(userData => new User(
        userData.id,
        userData.email,
        userData.name,
        userData.role
      ));
    } catch (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }
  }
}
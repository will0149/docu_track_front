import { useState, useEffect } from 'react';
import { GetUserUseCase } from '../../domain/usecases/GetUserUseCase.js';
import { UserApiRepository } from '../../infrastructure/api/UserApiRepository.js';
import { apiClient } from '../../infrastructure/api/ApiClient.js';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const userRepository = new UserApiRepository(apiClient);
  const getUserUseCase = new GetUserUseCase(userRepository);

  const getUser = async (userId) => {
    setLoading(true);
    setError(null);
    
    try {
      const user = await getUserUseCase.execute(userId);
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getAllUsers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const allUsers = await userRepository.findAll();
      setUsers(allUsers);
      return allUsers;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (userData) => {
    setLoading(true);
    setError(null);
    
    try {
      const newUser = await userRepository.save(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (user) => {
    setLoading(true);
    setError(null);
    
    try {
      const updatedUser = await userRepository.save(user);
      setUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
      return updatedUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    setLoading(true);
    setError(null);
    
    try {
      await userRepository.delete(userId);
      setUsers(prev => prev.filter(u => u.id !== userId));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    getUser,
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
  };
};
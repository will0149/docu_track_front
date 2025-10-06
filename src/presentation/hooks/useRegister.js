import { useState } from 'react';
import { RegisterUserUseCase } from '../../domain/usecases/RegisterUserUseCase.js';
import { apiClient } from '../../infrastructure/api/ApiClient.js';

export const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const registerUserUseCase = new RegisterUserUseCase(apiClient);

  const register = async (username, email, password1, password2) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const result = await registerUserUseCase.execute(username, email, password1, password2);
      
      // Only set success state if it's not an auto-login scenario
      if (!result.autoLogin) {
        setSuccess(true);
      }
      
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetState = () => {
    setError(null);
    setSuccess(false);
  };

  return {
    register,
    loading,
    error,
    success,
    resetState
  };
};
import { useState } from 'react';
import { AuthenticateUserUseCase } from '../../domain/usecases/AuthenticateUserUseCase.js';
import { apiClient } from '../../infrastructure/api/ApiClient.js';
import { useAuth as useAuthContext } from '../context/AuthContext.js';

export const useAuthActions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { login: contextLogin, logout: contextLogout } = useAuthContext();

  const authenticateUserUseCase = new AuthenticateUserUseCase(apiClient);

  const login = async (usernameOrUser, passwordOrToken, refreshToken = null) => {
    setLoading(true);
    setError(null);

    try {
      let result;

      // Check if this is a direct login call (with user object and token)
      if (typeof usernameOrUser === 'object' && passwordOrToken && typeof passwordOrToken === 'string') {
        // Direct login with user object and tokens (from registration)
        result = {
          user: usernameOrUser,
          token: passwordOrToken,
          refreshToken
        };
      } else {
        // Normal login with username and password
        result = await authenticateUserUseCase.execute(usernameOrUser, passwordOrToken);
      }

      await contextLogin(result.user, result.token, result.refreshToken);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    contextLogout();
  };

  return {
    login,
    logout,
    loading,
    error,
  };
};

export { useAuth } from '../context/AuthContext.js';
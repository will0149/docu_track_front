import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { localStorageService } from '../../infrastructure/storage/LocalStorageService.js';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        error: null,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
        isAuthenticated: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };
    default:
      return state;
  }
};

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const token = localStorageService.getAuthToken();
    const user = localStorageService.getUser();
    
    if (token && user) {
      // Ensure user has required methods
      const userEntity = {
        ...user,
        isAdmin: user.isAdmin || (() => user.role === 'ADMIN' || user.is_staff),
        getDisplayName: user.getDisplayName || (() => user.name || user.username || user.email)
      };
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user: userEntity, token },
      });
    }
  }, []);

  const login = async (user, token, refreshToken = null) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Create a User entity from the response data
      const userEntity = {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name || user.username || (user.first_name && user.last_name ? user.first_name + ' ' + user.last_name : ''),
        role: user.role || (user.is_staff ? 'ADMIN' : 'USER'),
        isAdmin: () => user.is_staff || user.is_superuser || user.role === 'ADMIN',
        getDisplayName: () => user.name || user.username || (user.first_name && user.last_name ? user.first_name + ' ' + user.last_name : '') || user.email || 'User'
      };
      
      localStorageService.setAuthToken(token);
      localStorageService.setUser(userEntity);
      
      if (refreshToken) {
        localStorageService.setRefreshToken(refreshToken);
      }
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user: userEntity, token },
      });
    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error.message,
      });
    }
  };

  const logout = () => {
    localStorageService.removeAuthToken();
    localStorageService.removeRefreshToken();
    localStorageService.removeUser();
    dispatch({ type: 'LOGOUT' });
  };

  const value = {
    ...state,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
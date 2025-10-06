export class LocalStorageService {
  setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  getItem(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }

  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  setAuthToken(token) {
    this.setItem('authToken', token);
  }

  getAuthToken() {
    return this.getItem('authToken');
  }

  removeAuthToken() {
    this.removeItem('authToken');
  }

  setRefreshToken(refreshToken) {
    this.setItem('refreshToken', refreshToken);
  }

  getRefreshToken() {
    return this.getItem('refreshToken');
  }

  removeRefreshToken() {
    this.removeItem('refreshToken');
  }

  setUser(user) {
    this.setItem('currentUser', user);
  }

  getUser() {
    return this.getItem('currentUser');
  }

  removeUser() {
    this.removeItem('currentUser');
  }
}

export const localStorageService = new LocalStorageService();
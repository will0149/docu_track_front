export const jwtUtils = {
  // Decode JWT token payload without verification (for client-side use only)
  decodeToken: (token) => {
    try {
      if (!token) return null;
      
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      
      const payload = parts[1];
      const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      
      return JSON.parse(decoded);
    } catch (error) {
      console.error('Error decoding JWT token:', error);
      return null;
    }
  },

  // Check if token is expired
  isTokenExpired: (token) => {
    const payload = jwtUtils.decodeToken(token);
    if (!payload || !payload.exp) return true;
    
    const now = Math.floor(Date.now() / 1000);
    return payload.exp < now;
  },

  // Get user ID from token
  getUserIdFromToken: (token) => {
    const payload = jwtUtils.decodeToken(token);
    return payload?.user_id || null;
  },

  // Get token expiration date
  getTokenExpiration: (token) => {
    const payload = jwtUtils.decodeToken(token);
    if (!payload || !payload.exp) return null;
    
    return new Date(payload.exp * 1000);
  }
};
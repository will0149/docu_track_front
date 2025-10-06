export const config = {
  api: {
    baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:8000',
    timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 5000,
  },
  app: {
    name: 'Docu Track',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
  },
  features: {
    enableOfflineMode: process.env.REACT_APP_OFFLINE_MODE === 'true',
    enableNotifications: process.env.REACT_APP_NOTIFICATIONS === 'true',
  },
};
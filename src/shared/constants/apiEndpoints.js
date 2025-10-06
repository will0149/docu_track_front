export const API_ENDPOINTS = {
  USERS: {
    BASE: '/user',
    BY_ID: (id) => `/user/${id}`,
    BY_EMAIL: (email) => `/user?email=${email}`,
  },
  DOCUMENTS: {
    BASE: '/documents',
    BY_ID: (id) => `/documents/${id}`,
    BY_OWNER: (ownerId) => `/documents?ownerId=${ownerId}`,
    BY_STATUS: (status) => `/documents?status=${status}`,
  },
  AUTH: {
    LOGIN: '/user/login/',
    REGISTER: '/user/register/',
    LOGOUT: '/user/logout/',
    REFRESH: '/user/refresh/',
    VERIFY: '/user/verify/',
  },
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

export const DOCUMENT_STATUS = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED',
};

export const USER_ROLES = {
  USER: 'USER',
  ADMIN: 'ADMIN',
};
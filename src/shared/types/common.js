export const EntityStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  PENDING: 'PENDING',
  DELETED: 'DELETED'
};

export const LoadingStates = {
  IDLE: 'IDLE',
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR'
};

export const SortOrder = {
  ASC: 'ASC',
  DESC: 'DESC'
};

export const createPaginationInfo = (page = 1, limit = 10, total = 0) => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit),
  hasNextPage: page < Math.ceil(total / limit),
  hasPreviousPage: page > 1,
  startIndex: (page - 1) * limit,
  endIndex: Math.min(page * limit, total)
});

export const createApiResponse = (data = null, success = true, message = '', errors = []) => ({
  data,
  success,
  message,
  errors,
  timestamp: new Date().toISOString()
});

export const createFormField = (value = '', error = '', touched = false, validators = []) => ({
  value,
  error,
  touched,
  validators,
  isValid: !error && touched
});
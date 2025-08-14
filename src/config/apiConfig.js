// API Configuration for Java Spring Boot Backend Integration

// Environment-based configuration
export const API_CONFIG = {
  // Base URL for the Java Spring Boot backend
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? '/api/v1'  // In production, requests go through reverse proxy
    : 'http://localhost:8181/api/v1',  // In development, direct to Spring Boot server
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
  
  // Default pagination settings
  DEFAULT_PAGE_SIZE: 10,
  
  // Retry configuration
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
};

// API Endpoints
export const ENDPOINTS = {
  // User endpoints
  USERS: {
    BASE: '/users',
    BY_ID: (id) => `/users/${id}`,
    SEARCH: '/users/search',
  },
  
  // Learning Plan endpoints
  LEARNING_PLANS: {
    BASE: '/learning-plans',
    BY_ID: (id) => `/learning-plans/${id}`,
    BY_USER: (userId) => `/learning-plans/users/${userId}`,
    BY_USER_PAGINATED: (userId) => `/learning-plans/users/${userId}/paginated`,
    BY_USER_STATUS: (userId, status) => `/learning-plans/users/${userId}/status/${status}`,
    SEARCH: '/learning-plans/search',
    PUBLIC: '/learning-plans/public',
    TEMPLATES: '/learning-plans/templates',
    BY_TECHNOLOGY: (tech) => `/learning-plans/technology/${tech}`,
    START: (id) => `/learning-plans/${id}/start`,
    COMPLETE: (id) => `/learning-plans/${id}/complete`,
    PAUSE: (id) => `/learning-plans/${id}/pause`,
    PROGRESS: (id) => `/learning-plans/${id}/progress`,
    CLONE: (id) => `/learning-plans/${id}/clone`,
    STATS: (userId) => `/learning-plans/users/${userId}/stats`,
    ADD_TECHNOLOGY: (planId, techId) => `/learning-plans/${planId}/technologies/${techId}`,
    REMOVE_TECHNOLOGY: (planId, techId) => `/learning-plans/${planId}/technologies/${techId}`,
  },
  
  // Technology endpoints
  TECHNOLOGIES: {
    BASE: '/technologies',
    BY_ID: (id) => `/technologies/${id}`,
    BY_CATEGORY: (category) => `/technologies/category/${category}`,
    SEARCH: '/technologies/search',
  },
  
  // Health check
  HEALTH: '/actuator/health',
};

// Request headers
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
};

// Status codes for different scenarios
export const STATUS_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  NOT_FOUND: 'Resource not found.',
  UNAUTHORIZED: 'Please log in to continue.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  TIMEOUT: 'Request timed out. Please try again.',
};

// Development and debugging settings
export const DEBUG_CONFIG = {
  ENABLE_LOGGING: process.env.NODE_ENV === 'development',
  LOG_REQUESTS: true,
  LOG_RESPONSES: true,
  LOG_ERRORS: true,
};

// Feature flags for different environments
export const FEATURE_FLAGS = {
  ENABLE_MOCK_DATA: process.env.NODE_ENV === 'development' && process.env.REACT_APP_USE_MOCK_DATA === 'true',
  ENABLE_EXPORT: true, // Will be implemented later
  ENABLE_TEMPLATES: true,
  ENABLE_PUBLIC_PLANS: true,
  ENABLE_USER_MANAGEMENT: true,
};

// Cache configuration
export const CACHE_CONFIG = {
  TECHNOLOGIES_TTL: 1000 * 60 * 30, // 30 minutes
  PUBLIC_PLANS_TTL: 1000 * 60 * 15, // 15 minutes
  TEMPLATES_TTL: 1000 * 60 * 60, // 1 hour
};

export default {
  API_CONFIG,
  ENDPOINTS,
  DEFAULT_HEADERS,
  STATUS_CODES,
  ERROR_MESSAGES,
  DEBUG_CONFIG,
  FEATURE_FLAGS,
  CACHE_CONFIG,
}; 
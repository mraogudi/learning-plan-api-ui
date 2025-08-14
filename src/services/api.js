import axios from 'axios';

// Base URL for the Java Spring Boot backend
const BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api/v1' 
  : 'http://localhost:8181/api/v1';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    if (error.response) {
      // Server responded with error status
      console.error('Error Status:', error.response.status);
      console.error('Error Data:', error.response.data);
    } else if (error.request) {
      // Request was made but no response
      console.error('No response received:', error.request);
    } else {
      // Something else happened
      console.error('Error Message:', error.message);
    }
    return Promise.reject(error);
  }
);

export const userAPI = {
  // Create user
  createUser: async (userData) => {
    try {
      const response = await api.post('/users', userData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create user');
    }
  },

  // Get user by ID
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user');
    }
  },

  // Update user
  updateUser: async (userId, userData) => {
    try {
      const response = await api.put(`/users/${userId}`, userData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update user');
    }
  },

  // Search users by name
  searchUsers: async (name) => {
    try {
      const response = await api.get(`/users/search?name=${encodeURIComponent(name)}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search users');
    }
  },
};

export const learningPlanAPI = {
  // Create learning plan
  createLearningPlan: async (userId, planData) => {
    try {
      const response = await api.post(`/learning-plans/users/${userId}`, planData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create learning plan');
    }
  },

  // Get learning plan by ID
  getLearningPlan: async (planId) => {
    try {
      const response = await api.get(`/learning-plans/${planId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch learning plan');
    }
  },

  // Update learning plan
  updateLearningPlan: async (planId, planData) => {
    try {
      const response = await api.put(`/learning-plans/${planId}`, planData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update learning plan');
    }
  },

  // Delete learning plan
  deleteLearningPlan: async (planId) => {
    try {
      await api.delete(`/learning-plans/${planId}`);
      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete learning plan');
    }
  },

  // Get user's learning plans
  getUserLearningPlans: async (userId) => {
    try {
      const response = await api.get(`/learning-plans/users/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user learning plans');
    }
  },

  // Get user's learning plans with pagination
  getUserLearningPlansPaginated: async (userId, page = 0, size = 10) => {
    try {
      const response = await api.get(`/learning-plans/users/${userId}/paginated?page=${page}&size=${size}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user learning plans');
    }
  },

  // Get user's learning plans by status
  getUserLearningPlansByStatus: async (userId, status) => {
    try {
      const response = await api.get(`/learning-plans/users/${userId}/status/${status}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch learning plans by status');
    }
  },

  // Search learning plans by title
  searchLearningPlans: async (title) => {
    try {
      const response = await api.get(`/learning-plans/search?title=${encodeURIComponent(title)}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search learning plans');
    }
  },

  // Get learning plans by technology
  getLearningPlansByTechnology: async (technologyName) => {
    try {
      const response = await api.get(`/learning-plans/technology/${encodeURIComponent(technologyName)}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch learning plans by technology');
    }
  },

  // Get public learning plans
  getPublicLearningPlans: async (page = 0, size = 10) => {
    try {
      const response = await api.get(`/learning-plans/public?page=${page}&size=${size}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch public learning plans');
    }
  },

  // Get learning plan templates
  getLearningPlanTemplates: async (page = 0, size = 10) => {
    try {
      const response = await api.get(`/learning-plans/templates?page=${page}&size=${size}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch learning plan templates');
    }
  },

  // Add technology to learning plan
  addTechnologyToLearningPlan: async (planId, technologyId) => {
    try {
      const response = await api.post(`/learning-plans/${planId}/technologies/${technologyId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to add technology to learning plan');
    }
  },

  // Remove technology from learning plan
  removeTechnologyFromLearningPlan: async (planId, technologyId) => {
    try {
      const response = await api.delete(`/learning-plans/${planId}/technologies/${technologyId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to remove technology from learning plan');
    }
  },

  // Start learning plan
  startLearningPlan: async (planId) => {
    try {
      const response = await api.put(`/learning-plans/${planId}/start`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to start learning plan');
    }
  },

  // Complete learning plan
  completeLearningPlan: async (planId) => {
    try {
      const response = await api.put(`/learning-plans/${planId}/complete`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to complete learning plan');
    }
  },

  // Pause learning plan
  pauseLearningPlan: async (planId) => {
    try {
      const response = await api.put(`/learning-plans/${planId}/pause`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to pause learning plan');
    }
  },

  // Update learning plan progress
  updateProgress: async (planId, progressPercentage) => {
    try {
      const response = await api.put(`/learning-plans/${planId}/progress`, {
        progressPercentage
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update progress');
    }
  },

  // Clone learning plan as template
  cloneLearningPlanAsTemplate: async (planId, title) => {
    try {
      const response = await api.post(`/learning-plans/${planId}/clone`, { title });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to clone learning plan');
    }
  },

  // Get learning plan statistics for user
  getUserLearningPlanStats: async (userId) => {
    try {
      const response = await api.get(`/learning-plans/users/${userId}/stats`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch learning plan statistics');
    }
  },
};

export const technologyAPI = {
  // Get all technologies
  getAllTechnologies: async () => {
    try {
      const response = await api.get('/technologies');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch technologies');
    }
  },

  // Get technology by ID
  getTechnologyById: async (technologyId) => {
    try {
      const response = await api.get(`/technologies/${technologyId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch technology');
    }
  },

  // Get technologies by category
  getTechnologiesByCategory: async (category) => {
    try {
      const response = await api.get(`/technologies/category/${category}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch technologies by category');
    }
  },

  // Search technologies by name
  searchTechnologies: async (name) => {
    try {
      const response = await api.get(`/technologies/search?name=${encodeURIComponent(name)}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search technologies');
    }
  },

  // Get technologies with pagination
  getTechnologiesPaginated: async (page = 0, size = 10) => {
    try {
      const response = await api.get(`/technologies?page=${page}&size=${size}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch technologies');
    }
  },
};

// Legacy API for backward compatibility
export const legacyAPI = {
  // Generate learning plan (maps to create learning plan)
  generateLearningPlan: async (planData) => {
    // For backward compatibility, assume user ID 1 if not provided
    const userId = planData.userId || 1;
    return learningPlanAPI.createLearningPlan(userId, {
      title: planData.title || 'Generated Learning Plan',
      description: planData.description || '',
      difficultyLevel: planData.difficultyLevel || 'MEDIUM',
      estimatedDurationWeeks: planData.timeframe || 12,
      estimatedHoursPerWeek: planData.hoursPerWeek || 10,
      prerequisites: planData.prerequisites || '',
      learningObjectives: planData.learningObjectives || '',
      tags: planData.technologies || []
    });
  },

  // Export learning plan to Excel (placeholder - to be implemented)
  exportLearningPlan: async (planData) => {
    // This would need to be implemented on the backend
    throw new Error('Export functionality will be implemented in future updates');
  },

  // Get available technologies (maps to getAllTechnologies)
  getAvailableTechnologies: async () => {
    return technologyAPI.getAllTechnologies();
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/actuator/health');
      return response.data;
    } catch (error) {
      throw new Error('Backend service is not available');
    }
  },
};

// Maintain both new and legacy APIs
// New structured APIs
export { userAPI, learningPlanAPI, technologyAPI };

// Legacy API for backward compatibility
export { legacyAPI };

export default api; 
// LearningPlan model that matches the Java Spring Boot backend LearningPlan entity

export const PlanStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  ARCHIVED: 'ARCHIVED'
};

export const DifficultyLevel = {
  EASY: 'EASY',
  MEDIUM: 'MEDIUM',
  HARD: 'HARD',
  EXPERT: 'EXPERT'
};

export class LearningPlan {
  constructor(data = {}) {
    this.id = data.id || null;
    this.title = data.title || '';
    this.description = data.description || '';
    this.user = data.user || null;
    this.status = data.status || PlanStatus.DRAFT;
    this.difficultyLevel = data.difficultyLevel || DifficultyLevel.MEDIUM;
    this.estimatedDurationWeeks = data.estimatedDurationWeeks || null;
    this.estimatedHoursPerWeek = data.estimatedHoursPerWeek || null;
    this.totalEstimatedHours = data.totalEstimatedHours || null;
    this.startDate = data.startDate || null;
    this.targetCompletionDate = data.targetCompletionDate || null;
    this.actualCompletionDate = data.actualCompletionDate || null;
    this.progressPercentage = data.progressPercentage || 0.0;
    this.technologies = data.technologies || [];
    this.items = data.items || [];
    this.tags = data.tags || [];
    this.isPublic = data.isPublic || false;
    this.isTemplate = data.isTemplate || false;
    this.prerequisites = data.prerequisites || '';
    this.learningObjectives = data.learningObjectives || '';
    this.createdAt = data.createdAt || null;
    this.updatedAt = data.updatedAt || null;
  }

  // Check if plan is completed
  isCompleted() {
    return this.status === PlanStatus.COMPLETED;
  }

  // Check if plan is active
  isActive() {
    return this.status === PlanStatus.ACTIVE;
  }

  // Check if plan is in draft
  isDraft() {
    return this.status === PlanStatus.DRAFT;
  }

  // Get progress as formatted percentage
  getFormattedProgress() {
    return `${Math.round(this.progressPercentage || 0)}%`;
  }

  // Get estimated completion date based on start date and duration
  getEstimatedCompletionDate() {
    if (this.startDate && this.estimatedDurationWeeks) {
      const startDate = new Date(this.startDate);
      const estimatedCompletion = new Date(startDate);
      estimatedCompletion.setDate(startDate.getDate() + (this.estimatedDurationWeeks * 7));
      return estimatedCompletion;
    }
    return this.targetCompletionDate ? new Date(this.targetCompletionDate) : null;
  }

  // Calculate total estimated hours if not provided
  calculateTotalHours() {
    if (this.estimatedDurationWeeks && this.estimatedHoursPerWeek) {
      return this.estimatedDurationWeeks * this.estimatedHoursPerWeek;
    }
    return this.totalEstimatedHours || 0;
  }

  // Get technology names as array
  getTechnologyNames() {
    return this.technologies.map(tech => typeof tech === 'string' ? tech : tech.name);
  }

  // Create learning plan object for API calls
  toApiPayload() {
    return {
      title: this.title,
      description: this.description,
      difficultyLevel: this.difficultyLevel,
      estimatedDurationWeeks: this.estimatedDurationWeeks,
      estimatedHoursPerWeek: this.estimatedHoursPerWeek,
      totalEstimatedHours: this.totalEstimatedHours || this.calculateTotalHours(),
      startDate: this.startDate,
      targetCompletionDate: this.targetCompletionDate,
      prerequisites: this.prerequisites,
      learningObjectives: this.learningObjectives,
      isPublic: this.isPublic,
      isTemplate: this.isTemplate,
      tags: this.tags
    };
  }

  // Create learning plan object for updates
  toUpdatePayload() {
    return {
      title: this.title,
      description: this.description,
      status: this.status,
      difficultyLevel: this.difficultyLevel,
      estimatedDurationWeeks: this.estimatedDurationWeeks,
      estimatedHoursPerWeek: this.estimatedHoursPerWeek,
      startDate: this.startDate,
      targetCompletionDate: this.targetCompletionDate,
      prerequisites: this.prerequisites,
      learningObjectives: this.learningObjectives,
      isPublic: this.isPublic,
      isTemplate: this.isTemplate
    };
  }

  // Validate learning plan data
  validate() {
    const errors = [];

    if (!this.title || this.title.trim().length === 0) {
      errors.push('Title is required');
    }

    if (this.title && this.title.length > 200) {
      errors.push('Title cannot exceed 200 characters');
    }

    if (this.description && this.description.length > 1000) {
      errors.push('Description cannot exceed 1000 characters');
    }

    if (this.estimatedDurationWeeks && this.estimatedDurationWeeks <= 0) {
      errors.push('Estimated duration must be greater than 0');
    }

    if (this.estimatedHoursPerWeek && this.estimatedHoursPerWeek <= 0) {
      errors.push('Estimated hours per week must be greater than 0');
    }

    if (this.progressPercentage < 0 || this.progressPercentage > 100) {
      errors.push('Progress percentage must be between 0 and 100');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Helper functions
export const getPlanStatusDisplay = (status) => {
  const displayNames = {
    [PlanStatus.DRAFT]: 'Draft',
    [PlanStatus.ACTIVE]: 'Active',
    [PlanStatus.PAUSED]: 'Paused',
    [PlanStatus.COMPLETED]: 'Completed',
    [PlanStatus.CANCELLED]: 'Cancelled',
    [PlanStatus.ARCHIVED]: 'Archived'
  };
  return displayNames[status] || status;
};

export const getDifficultyLevelDisplay = (level) => {
  const displayNames = {
    [DifficultyLevel.EASY]: 'Easy',
    [DifficultyLevel.MEDIUM]: 'Medium',
    [DifficultyLevel.HARD]: 'Hard',
    [DifficultyLevel.EXPERT]: 'Expert'
  };
  return displayNames[level] || level;
};

export const getPlanStatusColor = (status) => {
  const colors = {
    [PlanStatus.DRAFT]: '#757575',
    [PlanStatus.ACTIVE]: '#2196F3',
    [PlanStatus.PAUSED]: '#FF9800',
    [PlanStatus.COMPLETED]: '#4CAF50',
    [PlanStatus.CANCELLED]: '#F44336',
    [PlanStatus.ARCHIVED]: '#9E9E9E'
  };
  return colors[status] || '#757575';
};

export const getDifficultyColor = (level) => {
  const colors = {
    [DifficultyLevel.EASY]: '#4CAF50',
    [DifficultyLevel.MEDIUM]: '#FF9800',
    [DifficultyLevel.HARD]: '#F44336',
    [DifficultyLevel.EXPERT]: '#9C27B0'
  };
  return colors[level] || '#757575';
};

export default LearningPlan; 
// Technology model that matches the Java Spring Boot backend Technology entity

export const TechnologyCategory = {
  PROGRAMMING_LANGUAGE: 'PROGRAMMING_LANGUAGE',
  FRAMEWORK: 'FRAMEWORK',
  DATABASE: 'DATABASE',
  FRONTEND: 'FRONTEND',
  BACKEND: 'BACKEND',
  MOBILE: 'MOBILE',
  CLOUD: 'CLOUD',
  DEVOPS: 'DEVOPS',
  MACHINE_LEARNING: 'MACHINE_LEARNING',
  DATA_SCIENCE: 'DATA_SCIENCE',
  CYBERSECURITY: 'CYBERSECURITY',
  TESTING: 'TESTING',
  VERSION_CONTROL: 'VERSION_CONTROL',
  IDE_TOOLS: 'IDE_TOOLS',
  OPERATING_SYSTEM: 'OPERATING_SYSTEM',
  OTHER: 'OTHER'
};

export const DifficultyLevel = {
  EASY: 'EASY',
  MEDIUM: 'MEDIUM',
  HARD: 'HARD',
  EXPERT: 'EXPERT'
};

export class Technology {
  constructor(data = {}) {
    this.id = data.id || null;
    this.name = data.name || '';
    this.description = data.description || '';
    this.category = data.category || TechnologyCategory.OTHER;
    this.difficultyLevel = data.difficultyLevel || DifficultyLevel.MEDIUM;
    this.logoUrl = data.logoUrl || '';
    this.documentationUrl = data.documentationUrl || '';
    this.officialWebsite = data.officialWebsite || '';
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.popularityScore = data.popularityScore || 0;
    this.prerequisites = data.prerequisites || '';
    this.estimatedLearningHours = data.estimatedLearningHours || null;
    this.tags = data.tags || [];
    this.learningPlans = data.learningPlans || [];
    this.createdAt = data.createdAt || null;
    this.updatedAt = data.updatedAt || null;
  }

  // Check if technology is active
  getIsActive() {
    return this.isActive;
  }

  // Get difficulty level display
  getDifficultyDisplay() {
    return getDifficultyLevelDisplay(this.difficultyLevel);
  }

  // Get category display
  getCategoryDisplay() {
    return getTechnologyCategoryDisplay(this.category);
  }

  // Get popularity percentage (assuming max score is 100)
  getPopularityPercentage() {
    return Math.min(this.popularityScore, 100);
  }

  // Check if technology has prerequisites
  hasPrerequisites() {
    return this.prerequisites && this.prerequisites.trim().length > 0;
  }

  // Get formatted learning time
  getFormattedLearningTime() {
    if (!this.estimatedLearningHours) return 'Not specified';
    
    if (this.estimatedLearningHours < 10) {
      return `${this.estimatedLearningHours} hours`;
    } else if (this.estimatedLearningHours < 40) {
      return `${this.estimatedLearningHours} hours (${Math.round(this.estimatedLearningHours / 8)} days)`;
    } else {
      const weeks = Math.round(this.estimatedLearningHours / 40);
      return `${this.estimatedLearningHours} hours (${weeks} weeks)`;
    }
  }

  // Create technology object for API calls
  toApiPayload() {
    return {
      name: this.name,
      description: this.description,
      category: this.category,
      difficultyLevel: this.difficultyLevel,
      logoUrl: this.logoUrl,
      documentationUrl: this.documentationUrl,
      officialWebsite: this.officialWebsite,
      isActive: this.isActive,
      popularityScore: this.popularityScore,
      prerequisites: this.prerequisites,
      estimatedLearningHours: this.estimatedLearningHours,
      tags: this.tags
    };
  }

  // Validate technology data
  validate() {
    const errors = [];

    if (!this.name || this.name.trim().length === 0) {
      errors.push('Technology name is required');
    }

    if (this.name && this.name.length > 100) {
      errors.push('Technology name cannot exceed 100 characters');
    }

    if (this.description && this.description.length > 1000) {
      errors.push('Description cannot exceed 1000 characters');
    }

    if (this.prerequisites && this.prerequisites.length > 500) {
      errors.push('Prerequisites cannot exceed 500 characters');
    }

    if (this.popularityScore < 0 || this.popularityScore > 100) {
      errors.push('Popularity score must be between 0 and 100');
    }

    if (this.estimatedLearningHours && this.estimatedLearningHours <= 0) {
      errors.push('Estimated learning hours must be greater than 0');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Helper functions
export const getTechnologyCategoryDisplay = (category) => {
  const displayNames = {
    [TechnologyCategory.PROGRAMMING_LANGUAGE]: 'Programming Language',
    [TechnologyCategory.FRAMEWORK]: 'Framework',
    [TechnologyCategory.DATABASE]: 'Database',
    [TechnologyCategory.FRONTEND]: 'Frontend',
    [TechnologyCategory.BACKEND]: 'Backend',
    [TechnologyCategory.MOBILE]: 'Mobile',
    [TechnologyCategory.CLOUD]: 'Cloud',
    [TechnologyCategory.DEVOPS]: 'DevOps',
    [TechnologyCategory.MACHINE_LEARNING]: 'Machine Learning',
    [TechnologyCategory.DATA_SCIENCE]: 'Data Science',
    [TechnologyCategory.CYBERSECURITY]: 'Cybersecurity',
    [TechnologyCategory.TESTING]: 'Testing',
    [TechnologyCategory.VERSION_CONTROL]: 'Version Control',
    [TechnologyCategory.IDE_TOOLS]: 'IDE & Tools',
    [TechnologyCategory.OPERATING_SYSTEM]: 'Operating System',
    [TechnologyCategory.OTHER]: 'Other'
  };
  return displayNames[category] || category;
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

export const getTechnologyCategoryColor = (category) => {
  const colors = {
    [TechnologyCategory.PROGRAMMING_LANGUAGE]: '#2196F3',
    [TechnologyCategory.FRAMEWORK]: '#4CAF50',
    [TechnologyCategory.DATABASE]: '#FF9800',
    [TechnologyCategory.FRONTEND]: '#E91E63',
    [TechnologyCategory.BACKEND]: '#673AB7',
    [TechnologyCategory.MOBILE]: '#00BCD4',
    [TechnologyCategory.CLOUD]: '#607D8B',
    [TechnologyCategory.DEVOPS]: '#795548',
    [TechnologyCategory.MACHINE_LEARNING]: '#9C27B0',
    [TechnologyCategory.DATA_SCIENCE]: '#3F51B5',
    [TechnologyCategory.CYBERSECURITY]: '#F44336',
    [TechnologyCategory.TESTING]: '#8BC34A',
    [TechnologyCategory.VERSION_CONTROL]: '#FF5722',
    [TechnologyCategory.IDE_TOOLS]: '#9E9E9E',
    [TechnologyCategory.OPERATING_SYSTEM]: '#424242',
    [TechnologyCategory.OTHER]: '#757575'
  };
  return colors[category] || '#757575';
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

// Group technologies by category
export const groupTechnologiesByCategory = (technologies) => {
  return technologies.reduce((groups, technology) => {
    const category = technology.category || TechnologyCategory.OTHER;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(technology);
    return groups;
  }, {});
};

// Filter technologies by difficulty
export const filterTechnologiesByDifficulty = (technologies, maxDifficulty) => {
  const difficultyOrder = [DifficultyLevel.EASY, DifficultyLevel.MEDIUM, DifficultyLevel.HARD, DifficultyLevel.EXPERT];
  const maxIndex = difficultyOrder.indexOf(maxDifficulty);
  
  return technologies.filter(tech => {
    const techIndex = difficultyOrder.indexOf(tech.difficultyLevel);
    return techIndex <= maxIndex;
  });
};

export default Technology; 
// User model that matches the Java Spring Boot backend User entity

export const SkillLevel = {
  BEGINNER: 'BEGINNER',
  INTERMEDIATE: 'INTERMEDIATE',
  ADVANCED: 'ADVANCED',
  EXPERT: 'EXPERT'
};

export const UserStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED',
  DELETED: 'DELETED'
};

export class User {
  constructor(data = {}) {
    this.id = data.id || null;
    this.username = data.username || '';
    this.email = data.email || '';
    this.firstName = data.firstName || '';
    this.lastName = data.lastName || '';
    this.password = data.password || '';
    this.skillLevel = data.skillLevel || SkillLevel.BEGINNER;
    this.yearsOfExperience = data.yearsOfExperience || 0;
    this.bio = data.bio || '';
    this.profilePictureUrl = data.profilePictureUrl || '';
    this.status = data.status || UserStatus.ACTIVE;
    this.learningPlans = data.learningPlans || [];
    this.createdAt = data.createdAt || null;
    this.updatedAt = data.updatedAt || null;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`.trim();
  }

  isActive() {
    return this.status === UserStatus.ACTIVE;
  }

  // Create user object for API calls (without sensitive data)
  toApiPayload() {
    return {
      username: this.username,
      email: this.email,
      firstName: this.firstName,
      lastName: this.lastName,
      password: this.password,
      skillLevel: this.skillLevel,
      yearsOfExperience: this.yearsOfExperience,
      bio: this.bio,
      profilePictureUrl: this.profilePictureUrl
    };
  }

  // Create user object for updates (without id and sensitive fields)
  toUpdatePayload() {
    return {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      bio: this.bio,
      skillLevel: this.skillLevel,
      yearsOfExperience: this.yearsOfExperience,
      profilePictureUrl: this.profilePictureUrl
    };
  }

  // Validate user data
  validate() {
    const errors = [];

    if (!this.username || this.username.length < 3) {
      errors.push('Username must be at least 3 characters long');
    }

    if (!this.email || !this.email.includes('@')) {
      errors.push('Valid email is required');
    }

    if (!this.firstName) {
      errors.push('First name is required');
    }

    if (!this.lastName) {
      errors.push('Last name is required');
    }

    if (!this.password || this.password.length < 6) {
      errors.push('Password must be at least 6 characters long');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Helper functions
export const getSkillLevelDisplay = (skillLevel) => {
  const displayNames = {
    [SkillLevel.BEGINNER]: 'Beginner',
    [SkillLevel.INTERMEDIATE]: 'Intermediate',
    [SkillLevel.ADVANCED]: 'Advanced',
    [SkillLevel.EXPERT]: 'Expert'
  };
  return displayNames[skillLevel] || skillLevel;
};

export const getUserStatusDisplay = (status) => {
  const displayNames = {
    [UserStatus.ACTIVE]: 'Active',
    [UserStatus.INACTIVE]: 'Inactive',
    [UserStatus.SUSPENDED]: 'Suspended',
    [UserStatus.DELETED]: 'Deleted'
  };
  return displayNames[status] || status;
};

export default User; 
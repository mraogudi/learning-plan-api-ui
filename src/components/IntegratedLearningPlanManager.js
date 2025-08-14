import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  CardActions,
  Chip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Tabs,
  Tab,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Add,
  Person,
  Assignment,
  School,
  PlayArrow,
  Pause,
  CheckCircle,
  Edit,
  Delete,
  Visibility,
  Public,
  Code,
  AccountCircle,
  Timeline
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';

// Import the new API services and models
import { userAPI, learningPlanAPI, technologyAPI } from '../services/api';
import { User, SkillLevel } from '../models/User';
import { LearningPlan, PlanStatus, DifficultyLevel, getPlanStatusColor, getDifficultyColor } from '../models/LearningPlan';
import { Technology, TechnologyCategory } from '../models/Technology';

const IntegratedLearningPlanManager = () => {
  // State management
  const [currentTab, setCurrentTab] = useState(0);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [learningPlans, setLearningPlans] = useState([]);
  const [technologies, setTechnologies] = useState([]);
  const [publicPlans, setPublicPlans] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Dialog states
  const [createUserDialog, setCreateUserDialog] = useState(false);
  const [createPlanDialog, setCreatePlanDialog] = useState(false);
  const [viewPlanDialog, setViewPlanDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Form hooks
  const { register: registerUser, handleSubmit: handleSubmitUser, reset: resetUser, formState: { errors: userErrors } } = useForm();
  const { register: registerPlan, handleSubmit: handleSubmitPlan, reset: resetPlan, formState: { errors: planErrors } } = useForm();

  // Initialize data on component mount
  useEffect(() => {
    initializeData();
  }, []);

  // Load user-specific data when user changes
  useEffect(() => {
    if (currentUser) {
      loadUserData();
    }
  }, [currentUser]);

  const initializeData = async () => {
    setLoading(true);
    try {
      // Load technologies and public data
      const [techData, publicPlansData, templatesData] = await Promise.all([
        technologyAPI.getAllTechnologies(),
        learningPlanAPI.getPublicLearningPlans(),
        learningPlanAPI.getLearningPlanTemplates()
      ]);
      
      setTechnologies(techData);
      setPublicPlans(publicPlansData.content || publicPlansData);
      setTemplates(templatesData.content || templatesData);
      
      // Set a default user (for demo purposes)
      setCurrentUser({ id: 1, username: 'john_doe', firstName: 'John', lastName: 'Doe' });
    } catch (err) {
      setError('Failed to initialize data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    if (!currentUser) return;
    
    setLoading(true);
    try {
      const [plansData, statsData] = await Promise.all([
        learningPlanAPI.getUserLearningPlans(currentUser.id),
        learningPlanAPI.getUserLearningPlanStats(currentUser.id)
      ]);
      
      setLearningPlans(plansData);
      setUserStats(statsData);
    } catch (err) {
      setError('Failed to load user data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // User management functions
  const handleCreateUser = async (userData) => {
    setLoading(true);
    try {
      const newUser = new User(userData);
      const validation = newUser.validate();
      
      if (!validation.isValid) {
        setError(validation.errors.join(', '));
        return;
      }
      
      const createdUser = await userAPI.createUser(newUser.toApiPayload());
      setUsers(prev => [...prev, createdUser]);
      setSuccess('User created successfully!');
      setCreateUserDialog(false);
      resetUser();
    } catch (err) {
      setError('Failed to create user: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Learning plan management functions
  const handleCreateLearningPlan = async (planData) => {
    if (!currentUser) {
      setError('Please select a user first');
      return;
    }
    
    setLoading(true);
    try {
      const newPlan = new LearningPlan(planData);
      const validation = newPlan.validate();
      
      if (!validation.isValid) {
        setError(validation.errors.join(', '));
        return;
      }
      
      const createdPlan = await learningPlanAPI.createLearningPlan(currentUser.id, newPlan.toApiPayload());
      setLearningPlans(prev => [...prev, createdPlan]);
      setSuccess('Learning plan created successfully!');
      setCreatePlanDialog(false);
      resetPlan();
      loadUserData(); // Refresh stats
    } catch (err) {
      setError('Failed to create learning plan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStartPlan = async (planId) => {
    setLoading(true);
    try {
      const updatedPlan = await learningPlanAPI.startLearningPlan(planId);
      setLearningPlans(prev => prev.map(plan => plan.id === planId ? updatedPlan : plan));
      setSuccess('Learning plan started!');
      loadUserData(); // Refresh stats
    } catch (err) {
      setError('Failed to start learning plan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCompletePlan = async (planId) => {
    setLoading(true);
    try {
      const updatedPlan = await learningPlanAPI.completeLearningPlan(planId);
      setLearningPlans(prev => prev.map(plan => plan.id === planId ? updatedPlan : plan));
      setSuccess('Learning plan completed!');
      loadUserData(); // Refresh stats
    } catch (err) {
      setError('Failed to complete learning plan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePausePlan = async (planId) => {
    setLoading(true);
    try {
      const updatedPlan = await learningPlanAPI.pauseLearningPlan(planId);
      setLearningPlans(prev => prev.map(plan => plan.id === planId ? updatedPlan : plan));
      setSuccess('Learning plan paused!');
      loadUserData(); // Refresh stats
    } catch (err) {
      setError('Failed to pause learning plan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = async (planId, progress) => {
    setLoading(true);
    try {
      const updatedPlan = await learningPlanAPI.updateProgress(planId, progress);
      setLearningPlans(prev => prev.map(plan => plan.id === planId ? updatedPlan : plan));
      setSuccess('Progress updated!');
    } catch (err) {
      setError('Failed to update progress: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Render functions
  const renderLearningPlanCard = (plan) => (
    <Card key={plan.id} sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h6" component="h3">
            {plan.title}
          </Typography>
          <Chip 
            label={plan.status} 
            size="small" 
            sx={{ 
              backgroundColor: getPlanStatusColor(plan.status),
              color: 'white'
            }}
          />
        </Box>
        
        <Typography variant="body2" color="text.secondary" paragraph>
          {plan.description}
        </Typography>
        
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" gutterBottom>
            Progress: {Math.round(plan.progressPercentage || 0)}%
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={plan.progressPercentage || 0} 
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
          <Chip 
            label={plan.difficultyLevel} 
            size="small" 
            sx={{ 
              backgroundColor: getDifficultyColor(plan.difficultyLevel),
              color: 'white'
            }}
          />
          {plan.estimatedDurationWeeks && (
            <Chip label={`${plan.estimatedDurationWeeks} weeks`} size="small" variant="outlined" />
          )}
          {plan.totalEstimatedHours && (
            <Chip label={`${plan.totalEstimatedHours} hours`} size="small" variant="outlined" />
          )}
        </Box>
        
        {plan.technologies && plan.technologies.length > 0 && (
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {plan.technologies.slice(0, 3).map((tech, index) => (
              <Chip 
                key={index}
                icon={<Code />}
                label={typeof tech === 'string' ? tech : tech.name}
                size="small"
                variant="outlined"
              />
            ))}
            {plan.technologies.length > 3 && (
              <Chip label={`+${plan.technologies.length - 3} more`} size="small" variant="outlined" />
            )}
          </Box>
        )}
      </CardContent>
      
      <CardActions>
        <Tooltip title="View Details">
          <IconButton 
            size="small" 
            onClick={() => {
              setSelectedPlan(plan);
              setViewPlanDialog(true);
            }}
          >
            <Visibility />
          </IconButton>
        </Tooltip>
        
        {plan.status === PlanStatus.DRAFT && (
          <Tooltip title="Start Plan">
            <IconButton size="small" onClick={() => handleStartPlan(plan.id)}>
              <PlayArrow />
            </IconButton>
          </Tooltip>
        )}
        
        {plan.status === PlanStatus.ACTIVE && (
          <>
            <Tooltip title="Pause Plan">
              <IconButton size="small" onClick={() => handlePausePlan(plan.id)}>
                <Pause />
              </IconButton>
            </Tooltip>
            <Tooltip title="Complete Plan">
              <IconButton size="small" onClick={() => handleCompletePlan(plan.id)}>
                <CheckCircle />
              </IconButton>
            </Tooltip>
          </>
        )}
      </CardActions>
    </Card>
  );

  const renderUserStats = () => {
    if (!userStats) return null;
    
    return (
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="primary">{userStats.active || 0}</Typography>
              <Typography variant="body2">Active Plans</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="success.main">{userStats.completed || 0}</Typography>
              <Typography variant="body2">Completed</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="text.secondary">{userStats.draft || 0}</Typography>
              <Typography variant="body2">Drafts</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="warning.main">{userStats.paused || 0}</Typography>
              <Typography variant="body2">Paused</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <School color="primary" />
          Learning Plan Manager
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Integrated with Java Spring Boot Backend - Manage users, learning plans, and track progress
        </Typography>
        
        {currentUser && (
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccountCircle />
            <Typography variant="body2">
              Current User: {currentUser.firstName} {currentUser.lastName} ({currentUser.username})
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Stats Dashboard */}
      {currentUser && renderUserStats()}

      {/* Tabs */}
      <Paper elevation={2} sx={{ mb: 3 }}>
        <Tabs value={currentTab} onChange={(_, newValue) => setCurrentTab(newValue)}>
          <Tab label="My Learning Plans" icon={<Assignment />} />
          <Tab label="Public Plans" icon={<Public />} />
          <Tab label="Templates" icon={<School />} />
          <Tab label="Technologies" icon={<Code />} />
        </Tabs>
      </Paper>

      {/* Tab Content */}
      <Box>
        {/* My Learning Plans Tab */}
        {currentTab === 0 && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5">My Learning Plans</Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<Person />}
                  onClick={() => setCreateUserDialog(true)}
                >
                  Create User
                </Button>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setCreatePlanDialog(true)}
                  disabled={!currentUser}
                >
                  Create Plan
                </Button>
              </Box>
            </Box>
            
            {loading && <CircularProgress sx={{ display: 'block', mx: 'auto', my: 3 }} />}
            
            {learningPlans.length === 0 && !loading ? (
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  No learning plans found
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Create your first learning plan to get started
                </Typography>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {learningPlans.map(plan => (
                  <Grid item xs={12} md={6} lg={4} key={plan.id}>
                    {renderLearningPlanCard(plan)}
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        )}

        {/* Public Plans Tab */}
        {currentTab === 1 && (
          <Box>
            <Typography variant="h5" gutterBottom>Public Learning Plans</Typography>
            <Grid container spacing={3}>
              {publicPlans.map(plan => (
                <Grid item xs={12} md={6} lg={4} key={plan.id}>
                  {renderLearningPlanCard(plan)}
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Templates Tab */}
        {currentTab === 2 && (
          <Box>
            <Typography variant="h5" gutterBottom>Learning Plan Templates</Typography>
            <Grid container spacing={3}>
              {templates.map(template => (
                <Grid item xs={12} md={6} lg={4} key={template.id}>
                  {renderLearningPlanCard(template)}
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Technologies Tab */}
        {currentTab === 3 && (
          <Box>
            <Typography variant="h5" gutterBottom>Available Technologies</Typography>
            <Grid container spacing={2}>
              {technologies.map(tech => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={tech.id}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>{tech.name}</Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {tech.description}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Chip label={tech.category} size="small" variant="outlined" />
                        <Chip 
                          label={tech.difficultyLevel} 
                          size="small" 
                          sx={{ 
                            backgroundColor: getDifficultyColor(tech.difficultyLevel),
                            color: 'white'
                          }}
                        />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Box>

      {/* Create User Dialog */}
      <Dialog open={createUserDialog} onClose={() => setCreateUserDialog(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmitUser(handleCreateUser)}>
          <DialogTitle>Create New User</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  {...registerUser('username', { required: 'Username is required' })}
                  label="Username"
                  fullWidth
                  error={!!userErrors.username}
                  helperText={userErrors.username?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...registerUser('email', { required: 'Email is required' })}
                  label="Email"
                  type="email"
                  fullWidth
                  error={!!userErrors.email}
                  helperText={userErrors.email?.message}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  {...registerUser('firstName', { required: 'First name is required' })}
                  label="First Name"
                  fullWidth
                  error={!!userErrors.firstName}
                  helperText={userErrors.firstName?.message}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  {...registerUser('lastName', { required: 'Last name is required' })}
                  label="Last Name"
                  fullWidth
                  error={!!userErrors.lastName}
                  helperText={userErrors.lastName?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...registerUser('password', { required: 'Password is required' })}
                  label="Password"
                  type="password"
                  fullWidth
                  error={!!userErrors.password}
                  helperText={userErrors.password?.message}
                />
              </Grid>
              <Grid item xs={6}>
                <FormControl fullWidth>
                  <InputLabel>Skill Level</InputLabel>
                  <Select {...registerUser('skillLevel')} label="Skill Level">
                    {Object.values(SkillLevel).map(level => (
                      <MenuItem key={level} value={level}>{level}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  {...registerUser('yearsOfExperience')}
                  label="Years of Experience"
                  type="number"
                  fullWidth
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateUserDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : 'Create User'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Create Learning Plan Dialog */}
      <Dialog open={createPlanDialog} onClose={() => setCreatePlanDialog(false)} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmitPlan(handleCreateLearningPlan)}>
          <DialogTitle>Create Learning Plan</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  {...registerPlan('title', { required: 'Title is required' })}
                  label="Plan Title"
                  fullWidth
                  error={!!planErrors.title}
                  helperText={planErrors.title?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...registerPlan('description')}
                  label="Description"
                  multiline
                  rows={3}
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <FormControl fullWidth>
                  <InputLabel>Difficulty</InputLabel>
                  <Select {...registerPlan('difficultyLevel')} label="Difficulty">
                    {Object.values(DifficultyLevel).map(level => (
                      <MenuItem key={level} value={level}>{level}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={4}>
                <TextField
                  {...registerPlan('estimatedDurationWeeks')}
                  label="Duration (weeks)"
                  type="number"
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  {...registerPlan('estimatedHoursPerWeek')}
                  label="Hours per week"
                  type="number"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...registerPlan('prerequisites')}
                  label="Prerequisites"
                  multiline
                  rows={2}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...registerPlan('learningObjectives')}
                  label="Learning Objectives"
                  multiline
                  rows={2}
                  fullWidth
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreatePlanDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : 'Create Plan'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* View Plan Details Dialog */}
      <Dialog open={viewPlanDialog} onClose={() => setViewPlanDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Learning Plan Details</DialogTitle>
        <DialogContent>
          {selectedPlan && (
            <Box>
              <Typography variant="h6" gutterBottom>{selectedPlan.title}</Typography>
              <Typography variant="body1" paragraph>{selectedPlan.description}</Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">Status:</Typography>
                  <Chip 
                    label={selectedPlan.status}
                    sx={{ backgroundColor: getPlanStatusColor(selectedPlan.status), color: 'white' }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2">Progress:</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={selectedPlan.progressPercentage || 0}
                      sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                    />
                    <Typography variant="body2">{Math.round(selectedPlan.progressPercentage || 0)}%</Typography>
                  </Box>
                </Grid>
              </Grid>
              
              {selectedPlan.technologies && selectedPlan.technologies.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>Technologies:</Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {selectedPlan.technologies.map((tech, index) => (
                      <Chip 
                        key={index}
                        label={typeof tech === 'string' ? tech : tech.name}
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewPlanDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Status Messages */}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      
      {success && (
        <Alert severity="success" sx={{ mt: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}
    </Box>
  );
};

export default IntegratedLearningPlanManager; 
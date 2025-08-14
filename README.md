# Learning Plan Generator - React Frontend

A modern React frontend application for the Learning Plan Generator, integrated with a Java Spring Boot backend API. This application provides a comprehensive interface for managing users, creating learning plans, tracking progress, and exploring educational content.

## 🚀 Features

### Frontend Features
- **Modern React Application** with Material-UI components
- **Responsive Design** that works on all devices
- **Interactive Dashboard** with real-time data
- **User Management** with profile creation and management
- **Learning Plan Management** with CRUD operations
- **Progress Tracking** with visual progress indicators
- **Technology Catalog** with comprehensive technology information
- **Public Plans** browse and clone public learning plans
- **Template System** create and use learning plan templates
- **Search and Filter** capabilities across all data
- **Real-time Updates** with the Java backend

### Backend Integration
- **Java Spring Boot API** integration on port 8181
- **RESTful API** consumption with proper error handling
- **Data Models** that match backend entities
- **Authentication Ready** (user management implemented)
- **Pagination Support** for large datasets
- **Real-time Sync** between frontend and backend

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Material-UI 5** - Comprehensive component library
- **React Router 6** - Client-side routing
- **React Hook Form** - Form management
- **Axios** - HTTP client for API calls
- **React Hooks** - State and effect management

### Backend Integration
- **Java Spring Boot 3.2.0** - Backend API
- **RESTful APIs** - Standard HTTP APIs
- **JSON Data Format** - Structured data exchange
- **CORS Configuration** - Cross-origin resource sharing
- **Error Handling** - Comprehensive error management

## 📋 Prerequisites

### Frontend Requirements
- Node.js 16+ and npm 8+
- Modern web browser

### Backend Requirements
- Java Spring Boot API running on port 8181
- See `../learning-plan-api-java/README.md` for backend setup

## 🚀 Quick Start

### 1. Start the Backend First

```bash
# Navigate to the Java backend directory
cd ../learning-plan-api-java

# Start the Spring Boot application
mvn spring-boot:run
```

The backend will be available at: `http://localhost:8181/api/v1`

### 2. Install Frontend Dependencies

```bash
# In the frontend directory
npm install
```

### 3. Start the Frontend

```bash
npm start
```

The frontend will be available at: `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend root:

```env
# Backend API URL (optional - defaults are configured)
REACT_APP_API_URL=http://localhost:8181/api/v1

# Feature flags
REACT_APP_USE_MOCK_DATA=false
REACT_APP_ENABLE_DEBUG=true

# Other configurations
REACT_APP_DEFAULT_PAGE_SIZE=10
```

### API Configuration

The frontend is pre-configured to work with the Java backend:

- **Development**: `http://localhost:8181/api/v1`
- **Production**: `/api/v1` (assumes reverse proxy)

Configuration can be found in `src/config/apiConfig.js`.

## 📱 Application Structure

```
src/
├── components/                 # Reusable React components
│   ├── Header.js              # Application header
│   └── IntegratedLearningPlanManager.js  # Main dashboard component
├── pages/                     # Page components
│   ├── LearningPlanForm.js    # Legacy form (backward compatibility)
│   └── LearningPlanResults.js # Legacy results page
├── models/                    # Data models matching backend
│   ├── User.js               # User model and enums
│   ├── LearningPlan.js       # Learning plan model and enums
│   └── Technology.js         # Technology model and enums
├── services/                  # API services
│   └── api.js                # API client and methods
├── config/                    # Configuration files
│   └── apiConfig.js          # API configuration and endpoints
├── utils/                     # Utility functions
└── App.js                    # Main application component
```

## 🌐 API Integration

### Available APIs

The frontend integrates with the following backend APIs:

#### User Management
- `POST /users` - Create user
- `GET /users/{id}` - Get user by ID  
- `PUT /users/{id}` - Update user
- `GET /users/search` - Search users

#### Learning Plans
- `POST /learning-plans/users/{userId}` - Create learning plan
- `GET /learning-plans/{id}` - Get learning plan
- `PUT /learning-plans/{id}` - Update learning plan
- `DELETE /learning-plans/{id}` - Delete learning plan
- `GET /learning-plans/users/{userId}` - Get user's plans
- `PUT /learning-plans/{id}/start` - Start plan
- `PUT /learning-plans/{id}/complete` - Complete plan
- `PUT /learning-plans/{id}/progress` - Update progress

#### Technologies
- `GET /technologies` - Get all technologies
- `GET /technologies/category/{category}` - Get by category
- `GET /technologies/search` - Search technologies

### Sample API Usage

```javascript
import { userAPI, learningPlanAPI, technologyAPI } from './services/api';

// Create a new user
const newUser = await userAPI.createUser({
  username: 'john_doe',
  email: 'john@example.com',
  firstName: 'John',
  lastName: 'Doe',
  password: 'password123',
  skillLevel: 'INTERMEDIATE'
});

// Create a learning plan
const newPlan = await learningPlanAPI.createLearningPlan(userId, {
  title: 'Learn React Development',
  description: 'Complete React learning path',
  difficultyLevel: 'MEDIUM',
  estimatedDurationWeeks: 12
});

// Get all technologies
const technologies = await technologyAPI.getAllTechnologies();
```

## 🎨 UI Components

### Main Dashboard
The `IntegratedLearningPlanManager` component provides:

- **User Statistics** with progress cards
- **Tabbed Interface** for different data views
- **Learning Plan Cards** with status and progress
- **Technology Catalog** with categorized view
- **Public Plans** and templates browsing
- **Interactive Dialogs** for creating users and plans

### Key Features
- **Real-time Updates** when data changes
- **Progress Visualization** with progress bars
- **Status Indicators** with color-coded chips
- **Responsive Design** for all screen sizes
- **Error Handling** with user-friendly messages

## 🧪 Testing

### Run Tests

```bash
npm test
```

### Test Coverage

```bash
npm test -- --coverage
```

### Testing Backend Integration

1. Ensure backend is running
2. Check browser console for API calls
3. Verify data synchronization
4. Test error scenarios

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
```

### Deployment Considerations

1. **Backend First**: Deploy Java Spring Boot backend
2. **Environment Variables**: Configure production API URLs
3. **Reverse Proxy**: Set up nginx/Apache for routing
4. **CORS**: Ensure backend allows frontend domain
5. **SSL**: Use HTTPS in production

### Docker Deployment (Optional)

```dockerfile
# Dockerfile for React frontend
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🔄 Data Flow

1. **User Interaction** → React Component
2. **API Call** → Axios HTTP Request
3. **Backend Processing** → Java Spring Boot
4. **Database Operation** → JPA/Hibernate
5. **Response** → JSON Data
6. **State Update** → React State Management
7. **UI Update** → Component Re-render

## 🐛 Troubleshooting

### Common Issues

1. **Backend Connection Failed**
   - Ensure Java backend is running on port 8181
   - Check CORS configuration
   - Verify API endpoints in browser network tab

2. **CORS Errors**
   - Backend CORS is configured for localhost:3000
   - Check browser console for specific CORS messages
   - Verify backend SecurityConfig.java

3. **Data Not Loading**
   - Check backend logs for errors
   - Verify database connection in backend
   - Check browser network tab for failed requests

4. **Authentication Issues**
   - Currently using demo user (ID: 1)
   - Full authentication can be implemented
   - Check user creation in backend

### Debug Mode

Enable debug logging:

```javascript
// In src/config/apiConfig.js
export const DEBUG_CONFIG = {
  ENABLE_LOGGING: true,
  LOG_REQUESTS: true,
  LOG_RESPONSES: true,
  LOG_ERRORS: true,
};
```

## 🤝 Development Workflow

### Frontend Development

1. Start backend: `cd ../learning-plan-api-java && mvn spring-boot:run`
2. Start frontend: `npm start`
3. Open browser: `http://localhost:3000`
4. Make changes and see live reload

### API Testing

- Backend API docs: `http://localhost:8181/swagger-ui.html`
- Backend H2 console: `http://localhost:8181/h2-console`
- Frontend dev tools: Browser Developer Tools

## 📚 Learning Resources

### React & Frontend
- [React Documentation](https://reactjs.org/docs)
- [Material-UI Documentation](https://mui.com/)
- [React Router Documentation](https://reactrouter.com/)

### Backend Integration
- [Axios Documentation](https://axios-http.com/docs/intro)
- [REST API Best Practices](https://restfulapi.net/)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)

## 🔮 Future Enhancements

- **Authentication System** with JWT tokens
- **Real-time Updates** with WebSockets
- **Offline Support** with service workers
- **Export Functionality** for learning plans
- **Advanced Search** with filters
- **Notifications** for plan updates
- **Mobile App** with React Native

## 📄 License

This project is licensed under the MIT License.

---

**Integrated Frontend + Backend Architecture**
- Frontend: React + Material-UI on port 3000
- Backend: Java Spring Boot + JPA on port 8181
- Database: H2 (development) / PostgreSQL (production)
- API: RESTful JSON APIs with comprehensive endpoints 
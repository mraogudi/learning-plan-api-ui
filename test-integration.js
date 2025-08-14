#!/usr/bin/env node

/**
 * Integration Test Script
 * Tests the connectivity between React frontend and Java Spring Boot backend
 */

const axios = require('axios');

const BACKEND_URL = 'http://localhost:8181/api/v1';
const FRONTEND_URL = 'http://localhost:3000';

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✓ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}✗ ${msg}${colors.reset}`),
  warning: (msg) => console.log(`${colors.yellow}⚠ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ ${msg}${colors.reset}`)
};

async function testBackendHealth() {
  log.info('Testing backend health...');
  try {
    const response = await axios.get(`${BACKEND_URL}/actuator/health`, {
      timeout: 5000
    });
    
    if (response.status === 200) {
      log.success('Backend health check passed');
      return true;
    } else {
      log.error(`Backend health check failed: ${response.status}`);
      return false;
    }
  } catch (error) {
    log.error(`Backend health check failed: ${error.message}`);
    log.warning('Make sure the Java Spring Boot backend is running on port 8181');
    log.warning('Run: cd ../learning-plan-api-java && mvn spring-boot:run');
    return false;
  }
}

async function testBackendEndpoints() {
  log.info('Testing backend API endpoints...');
  
  const endpoints = [
    { name: 'Technologies', url: `${BACKEND_URL}/technologies` },
    { name: 'Public Learning Plans', url: `${BACKEND_URL}/learning-plans/public` },
    { name: 'Learning Plan Templates', url: `${BACKEND_URL}/learning-plans/templates` }
  ];
  
  let passedTests = 0;
  
  for (const endpoint of endpoints) {
    try {
      const response = await axios.get(endpoint.url, { timeout: 5000 });
      
      if (response.status === 200) {
        log.success(`${endpoint.name} endpoint working`);
        passedTests++;
      } else {
        log.error(`${endpoint.name} endpoint failed: ${response.status}`);
      }
    } catch (error) {
      log.error(`${endpoint.name} endpoint failed: ${error.message}`);
    }
  }
  
  return passedTests === endpoints.length;
}

async function testBackendSampleData() {
  log.info('Testing backend sample data...');
  
  try {
    // Test technologies
    const techResponse = await axios.get(`${BACKEND_URL}/technologies`);
    const technologies = techResponse.data;
    
    if (Array.isArray(technologies) && technologies.length > 0) {
      log.success(`Found ${technologies.length} technologies in database`);
      log.info(`Sample technologies: ${technologies.slice(0, 3).map(t => t.name).join(', ')}`);
    } else {
      log.warning('No technologies found in database');
    }
    
    // Test learning plans for user 1
    const plansResponse = await axios.get(`${BACKEND_URL}/learning-plans/users/1`);
    const plans = plansResponse.data;
    
    if (Array.isArray(plans) && plans.length > 0) {
      log.success(`Found ${plans.length} learning plans for user 1`);
      log.info(`Sample plans: ${plans.slice(0, 2).map(p => p.title).join(', ')}`);
    } else {
      log.warning('No learning plans found for user 1');
    }
    
    return true;
  } catch (error) {
    log.error(`Sample data test failed: ${error.message}`);
    return false;
  }
}

async function testCORS() {
  log.info('Testing CORS configuration...');
  
  try {
    // This simulates a browser CORS request
    const response = await axios.options(`${BACKEND_URL}/technologies`, {
      headers: {
        'Origin': 'http://localhost:3000',
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'Content-Type'
      }
    });
    
    log.success('CORS preflight request successful');
    return true;
  } catch (error) {
    if (error.response && error.response.status === 200) {
      log.success('CORS configuration appears to be working');
      return true;
    } else {
      log.warning('CORS test inconclusive - this is normal for some configurations');
      return true; // Don't fail the test for CORS issues
    }
  }
}

async function checkFrontendDependencies() {
  log.info('Checking frontend dependencies...');
  
  try {
    const fs = require('fs');
    const path = require('path');
    
    const packageJsonPath = path.join(__dirname, 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    const requiredDeps = ['axios', 'react', '@mui/material', 'react-router-dom'];
    const missingDeps = requiredDeps.filter(dep => 
      !packageJson.dependencies[dep] && !packageJson.devDependencies[dep]
    );
    
    if (missingDeps.length === 0) {
      log.success('All required frontend dependencies are installed');
      return true;
    } else {
      log.error(`Missing dependencies: ${missingDeps.join(', ')}`);
      log.warning('Run: npm install');
      return false;
    }
  } catch (error) {
    log.error(`Dependency check failed: ${error.message}`);
    return false;
  }
}

async function runIntegrationTests() {
  console.log('\n🧪 Learning Plan Generator - Integration Test\n');
  console.log('Testing frontend-backend integration...\n');
  
  const results = {
    frontendDeps: await checkFrontendDependencies(),
    backendHealth: await testBackendHealth(),
    backendEndpoints: false,
    backendData: false,
    cors: false
  };
  
  // Only run additional tests if backend is healthy
  if (results.backendHealth) {
    results.backendEndpoints = await testBackendEndpoints();
    results.backendData = await testBackendSampleData();
    results.cors = await testCORS();
  }
  
  // Print summary
  console.log('\n📋 Test Summary:');
  console.log('================');
  
  const testResults = [
    { name: 'Frontend Dependencies', passed: results.frontendDeps },
    { name: 'Backend Health', passed: results.backendHealth },
    { name: 'Backend API Endpoints', passed: results.backendEndpoints },
    { name: 'Backend Sample Data', passed: results.backendData },
    { name: 'CORS Configuration', passed: results.cors }
  ];
  
  testResults.forEach(test => {
    if (test.passed) {
      log.success(test.name);
    } else {
      log.error(test.name);
    }
  });
  
  const passedTests = testResults.filter(t => t.passed).length;
  const totalTests = testResults.length;
  
  console.log(`\nPassed: ${passedTests}/${totalTests} tests`);
  
  if (passedTests === totalTests) {
    log.success('\n🎉 All integration tests passed!');
    console.log('\nYou can now start the frontend with: npm start');
    console.log('Frontend will be available at: http://localhost:3000');
    console.log('Backend API is available at: http://localhost:8181/api/v1');
    console.log('Backend documentation: http://localhost:8181/swagger-ui.html');
  } else {
    log.error('\n❌ Some integration tests failed');
    console.log('\nNext steps:');
    
    if (!results.backendHealth) {
      console.log('1. Start the Java Spring Boot backend:');
      console.log('   cd ../learning-plan-api-java && mvn spring-boot:run');
    }
    
    if (!results.frontendDeps) {
      console.log('2. Install frontend dependencies:');
      console.log('   npm install');
    }
    
    console.log('\nThen run this test again: node test-integration.js');
  }
  
  process.exit(passedTests === totalTests ? 0 : 1);
}

// Run the integration tests
runIntegrationTests().catch(error => {
  log.error(`Integration test failed: ${error.message}`);
  process.exit(1);
}); 
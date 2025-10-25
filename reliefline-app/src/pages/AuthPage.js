import React, { useState } from 'react';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import { Box, Container, Paper, Tabs, Tab, Typography } from '@mui/material';

const AuthPage = () => {
  const [tabValue, setTabValue] = useState(0);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: '100%' }}>
          <Typography component="h1" variant="h4" align="center" gutterBottom>
            Emergency Response Hub
          </Typography>
          <Tabs value={tabValue} onChange={handleTabChange} centered>
            <Tab label="Sign In" />
            <Tab label="Register" />
          </Tabs>
          <Box sx={{ mt: 3 }}>
            {tabValue === 0 && <LoginForm onSwitchToRegister={() => setTabValue(1)} />}
            {tabValue === 1 && <RegisterForm onSwitchToLogin={() => setTabValue(0)} />}
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default AuthPage;
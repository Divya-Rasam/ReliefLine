// import React, { useState } from 'react';
// import api from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
// import { Button, TextField, Box, Typography, Alert, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

const RegisterForm = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'public'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  // const { login } = useAuth();
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setSuccess('');
  
  try {
    await api.post('/auth/register', formData);
    setSuccess('Registration successful! Please login.');
    setTimeout(() => onSwitchToLogin(), 2000);
  } catch (err) {
    setError(err.response?.data?.message || 'Registration failed');
  }
};
  
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
      <Typography component="h1" variant="h5" align="center">
        Create Account
      </Typography>
      <TextField
        margin="normal"
        required
        fullWidth
        label="Username"
        name="username"
        value={formData.username}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
      />
      <FormControl fullWidth margin="normal">
        <InputLabel>Role</InputLabel>
        <Select
          name="role"
          value={formData.role}
          onChange={handleChange}
          label="Role"
        >
          <MenuItem value="public">Public User</MenuItem>
          <MenuItem value="volunteer">Volunteer</MenuItem>
          <MenuItem value="coordinator">Coordinator</MenuItem>
        </Select>
      </FormControl>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
      >
        Register
      </Button>
      <Button onClick={onSwitchToLogin} fullWidth>
        Already have an account? Sign In
      </Button>
    </Box>
  );
};

export default RegisterForm;
import React from 'react';
import { Box, Typography, Paper, Grid, TextField, Button } from '@mui/material';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import { useAuth } from '../hooks/useAuth';

const ProfilePage = () => {
  const [currentPage, setCurrentPage] = React.useState('profile');
  const { user } = useAuth();
  const [formData, setFormData] = React.useState({
    username: user?.username || '',
    email: user?.email || '',
    role: user?.role || '',
    skills: '',
    availability: true,
    status: 'available'
  });
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle profile update
    console.log('Profile update:', formData);
  };
  
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Box sx={{ flexGrow: 1 }}>
        <Header />
        <Box sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            My Profile
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box 
                    sx={{ 
                      width: 150, 
                      height: 150, 
                      borderRadius: '50%', 
                      bgcolor: 'grey.300', 
                      mx: 'auto', 
                      mb: 2 
                    }}
                  />
                  <Typography variant="h6">{user?.username}</Typography>
                  <Typography variant="body2" color="textSecondary">{user?.role}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    margin="normal"
                    label="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    InputProps={{ readOnly: true }}
                  />
                  <TextField
                    fullWidth
                    margin="normal"
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    InputProps={{ readOnly: true }}
                  />
                  <TextField
                    fullWidth
                    margin="normal"
                    label="Role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    InputProps={{ readOnly: true }}
                  />
                  {user?.role === 'volunteer' && (
                    <>
                      <TextField
                        fullWidth
                        margin="normal"
                        label="Skills (comma separated)"
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                      />
                      <TextField
                        fullWidth
                        margin="normal"
                        label="Availability"
                        name="availability"
                        select
                        value={formData.availability}
                        onChange={handleChange}
                        SelectProps={{ native: true }}
                      >
                        <option value={true}>Available</option>
                        <option value={false}>Not Available</option>
                      </TextField>
                      <TextField
                        fullWidth
                        margin="normal"
                        label="Status"
                        name="status"
                        select
                        value={formData.status}
                        onChange={handleChange}
                        SelectProps={{ native: true }}
                      >
                        <option value="available">Available</option>
                        <option value="assigned">Assigned</option>
                        <option value="unavailable">Unavailable</option>
                      </TextField>
                    </>
                  )}
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ mt: 2 }}
                  >
                    Update Profile
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default ProfilePage;
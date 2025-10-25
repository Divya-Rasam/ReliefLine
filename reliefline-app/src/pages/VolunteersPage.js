import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import VolunteerList from '../components/volunteers/VolunteerList';

const VolunteersPage = () => {
  const [currentPage, setCurrentPage] = React.useState('volunteers');
  
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Box sx={{ flexGrow: 1 }}>
        <Header />
        <Box sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            Volunteer Management
          </Typography>
          <Paper sx={{ p: 2 }}>
            <VolunteerList />
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default VolunteersPage;
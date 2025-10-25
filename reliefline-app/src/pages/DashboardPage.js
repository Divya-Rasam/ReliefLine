import React, { useState } from 'react';
import { Box, Grid, Typography, Button, Paper } from '@mui/material';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import StatsCard from '../components/dashboard/StatsCard';
import RecentIncidents from '../components/dashboard/RecentIncidents';
import { 
  Warning, 
  People, 
  Assignment, 
  CheckCircle 
} from '@mui/icons-material';

const DashboardPage = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Box sx={{ flexGrow: 1 }}>
        <Header />
        <Box sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            Dashboard
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard 
                title="Total Incidents" 
                value="24" 
                icon={<Warning />} 
                color="#f44336" 
                change={12} 
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard 
                title="Active Volunteers" 
                value="18" 
                icon={<People />} 
                color="#2196f3" 
                change={5} 
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard 
                title="Active Assignments" 
                value="12" 
                icon={<Assignment />} 
                color="#ff9800" 
                change={0} 
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard 
                title="Resolved Incidents" 
                value="15" 
                icon={<CheckCircle />} 
                color="#4caf50" 
                change={8} 
              />
            </Grid>
            <Grid item xs={12}>
              <Paper sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">Recent Incidents</Typography>
                  <Button variant="contained">New Incident</Button>
                </Box>
                <RecentIncidents />
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardPage;
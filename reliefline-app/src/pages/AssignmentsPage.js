import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import AssignmentList from '../components/assignments/AssignmentList';

const AssignmentsPage = () => {
  const [currentPage, setCurrentPage] = React.useState('assignments');
  
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Box sx={{ flexGrow: 1 }}>
        <Header />
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h4">Assignment Management</Typography>
            <Button variant="contained">New Assignment</Button>
          </Box>
          <Paper sx={{ p: 2 }}>
            <AssignmentList />
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default AssignmentsPage;
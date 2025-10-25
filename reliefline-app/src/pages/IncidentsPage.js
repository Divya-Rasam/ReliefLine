import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import IncidentList from '../components/incidents/IncidentList';

const IncidentsPage = () => {
  const [currentPage, setCurrentPage] = useState('incidents');
  
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Box sx={{ flexGrow: 1 }}>
        <Header />
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h4">Incident Management</Typography>
            <Button variant="contained">Report New Incident</Button>
          </Box>
          <Paper sx={{ p: 2 }}>
            <IncidentList />
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default IncidentsPage;
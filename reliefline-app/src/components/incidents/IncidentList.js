import React from 'react';
import { useApi } from '../../hooks/useApi'; 
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import { Delete, Visibility } from '@mui/icons-material';

const IncidentList = () => {
  const { data: incidents, loading } = useApi('/incidents');
  
  if (loading) return <div>Loading incidents...</div>;
  
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Severity</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Reported By</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {incidents?.map((incident) => (
            <TableRow key={incident.id}>
              <TableCell>{incident.id}</TableCell>
              <TableCell>{incident.type}</TableCell>
              <TableCell>
                {incident.latitude.toFixed(4)}, {incident.longitude.toFixed(4)}
              </TableCell>
              <TableCell>
                <span className={`severity-badge severity-${incident.severity}`}>
                  {incident.severity}
                </span>
              </TableCell>
              <TableCell>
                <span className={`status-badge status-${incident.status}`}>
                  {incident.status}
                </span>
              </TableCell>
              <TableCell>{incident.reporter?.username}</TableCell>
              <TableCell>{new Date(incident.createdAt).toLocaleDateString()}</TableCell>
              <TableCell>
                <IconButton size="small">
                  <Visibility />
                </IconButton>
                <IconButton size="small" color="error">
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default IncidentList;
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import { 
  Dashboard, 
  Warning, 
  People, 
  Assignment, 
  Person 
} from '@mui/icons-material';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const { isCoordinator } = useAuth();
  
  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, page: 'dashboard' },
    { text: 'Incidents', icon: <Warning />, page: 'incidents' },
    ...(isCoordinator ? [{ text: 'Volunteers', icon: <People />, page: 'volunteers' }] : []),
    { text: 'Assignments', icon: <Assignment />, page: 'assignments' },
    { text: 'Profile', icon: <Person />, page: 'profile' },
  ];
  
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar />
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            selected={currentPage === item.page}
            onClick={() => setCurrentPage(item.page)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
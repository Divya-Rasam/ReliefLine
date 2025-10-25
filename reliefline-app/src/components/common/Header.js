import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { AppBar, Toolbar, Typography, Box, Badge, IconButton, ExitToApp } from '@mui/material';

import { Notifications, AccountCircle, ExitToApp } from '@mui/icons-material';

const Header = () => {
  const { user, logout } = useAuth();
  
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Emergency Response Hub
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton color="inherit">
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          <Typography variant="body1" sx={{ mx: 2 }}>
            {user?.username}
          </Typography>
          <IconButton color="inherit" onClick={logout}>
            <ExitToApp />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
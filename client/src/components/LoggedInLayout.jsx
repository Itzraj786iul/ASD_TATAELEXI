// client/src/components/LoggedInLayout.jsx
import React from 'react';
import { Box } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';

const LoggedInLayout = ({ children }) => {
  const { user } = useAuth();
  const drawerWidth = 240;

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar user={user} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          bgcolor: 'background.default', // Ensure the main content area has a background
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default LoggedInLayout;
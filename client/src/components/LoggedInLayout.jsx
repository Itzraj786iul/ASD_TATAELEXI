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
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default LoggedInLayout;
// client/src/components/MainLayout.jsx
import React from 'react';
import { Box } from '@mui/material';
import Navbar from './Navbar'; // Import the Navbar component

const MainLayout = ({ children }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh', // Use the full height of the screen
      }}
    >
      {/* The Navbar is now part of the layout */}
      <Navbar />
      
      {/* The main content area will grow to fill available space */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3, // Add some padding around the content
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;
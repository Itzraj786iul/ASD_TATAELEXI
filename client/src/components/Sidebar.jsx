// client/src/components/Sidebar.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Switch,
} from '@mui/material';
import {
  Dashboard,
  Assignment,
  Person,
  BarChart,
  Settings,
  LightMode,
  DarkMode,
} from '@mui/icons-material';
import { ColorModeContext } from '../context/ThemeContext';

const drawerWidth = 240;

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
  { text: 'New Screening', icon: <Assignment />, path: '/screening' },
  { text: 'My Profile', icon: <Person />, path: '/profile' },
  { text: 'Progress Reports', icon: <BarChart />, path: '/reports' },
  { text: 'Settings', icon: <Settings />, path: '/settings' },
];

const Sidebar = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const colorMode = React.useContext(ColorModeContext);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { 
          width: drawerWidth, 
          boxSizing: 'border-box',
          bgcolor: 'background.paper', // Use theme background
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto' }}>
        {/* User Profile Section */}
        <Box sx={{ p: 2, textAlign: 'center' }}>
          <Avatar sx={{ mx: 'auto', mb: 1, bgcolor: 'primary.main' }}>{user.firstName[0]}</Avatar>
          <Typography variant="h6">{user.firstName} {user.lastName}</Typography>
          <Typography variant="body2" color="text.secondary">{user.role}</Typography>
        </Box>
        
        {/* Theme Toggle */}
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <LightMode />
          <Switch checked={theme.palette.mode === 'dark'} onChange={colorMode.toggleColorMode} />
          <DarkMode />
        </Box>

        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                selected={location.pathname === item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  '&.Mui-selected': {
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                    '& .MuiListItemIcon-root': {
                      color: 'white',
                    },
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
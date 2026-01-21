// client/src/pages/SettingsPage.jsx
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Switch,
  Divider,
  Button,
  Alert,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { ColorModeContext } from '../context/ThemeContext';
import { useTheme } from '@mui/material/styles';

const SettingsPage = () => {
  const { user } = useAuth();
  const theme = useTheme();
  const colorMode = React.useContext(ColorModeContext);
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    screeningReminders: false,
  });

  const [alert, setAlert] = useState({ show: false, message: '', severity: 'success' });

  const handleNotificationChange = (event) => {
    setNotificationSettings({
      ...notificationSettings,
      [event.target.name]: event.target.checked,
    });
  };

  const handleSaveSettings = () => {
    // In a real app, you would save these to the backend
    console.log('Settings saved:', notificationSettings);
    setAlert({ show: true, message: 'Settings saved successfully!', severity: 'success' });
    setTimeout(() => setAlert({ show: false, message: '', severity: 'success' }), 3000);
  };

  return (
    <Box sx={{ width: '100%', p: 3 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Settings
      </Typography>

      {alert.show && <Alert severity={alert.severity} sx={{ mb: 3 }}>{alert.message}</Alert>}

      {/* Account Settings */}
      <Paper sx={{ mb: 3 }}>
        <List>
          <ListItem>
            <ListItemText
              primary="Email Address"
              secondary={user.email}
            />
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText
              primary="Account Type"
              secondary={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            />
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText
              primary="Member Since"
              secondary={new Date(user.createdAt).toLocaleDateString()}
            />
          </ListItem>
        </List>
      </Paper>

      {/* Preferences */}
      <Paper sx={{ mb: 3 }}>
        <List>
          <ListItem>
            <ListItemText
              primary="Dark Mode"
              secondary="Toggle between light and dark theme"
            />
            <ListItemSecondaryAction>
              <Switch
                edge="end"
                onChange={colorMode.toggleColorMode}
                checked={theme.palette.mode === 'dark'}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText
              primary="Email Notifications"
              secondary="Receive email updates about your account"
            />
            <ListItemSecondaryAction>
              <Switch
                edge="end"
                name="emailNotifications"
                onChange={handleNotificationChange}
                checked={notificationSettings.emailNotifications}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText
              primary="Screening Reminders"
              secondary="Get reminded to complete periodic screenings"
            />
            <ListItemSecondaryAction>
              <Switch
                edge="end"
                name="screeningReminders"
                onChange={handleNotificationChange}
                checked={notificationSettings.screeningReminders}
              />
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Paper>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="contained" onClick={handleSaveSettings}>
          Save Preferences
        </Button>
      </Box>
    </Box>
  );
};

export default SettingsPage;
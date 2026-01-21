// client/src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Alert,
} from '@mui/material';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'parent', // Default role
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { firstName, lastName, email, password, role } = formData;

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const { data } = await axios.post(
        'http://localhost:5000/api/users/register',
        { firstName, lastName, email, password, role },
        config
      );

      // On successful registration, you can store the token and user data
      // For now, we'll just navigate to the login page
      console.log('Registration successful:', data);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h4">
          Register
        </Typography>
        <Box component="form" onSubmit={onSubmit} sx={{ mt: 3, width: '100%' }}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            name="firstName"
            value={firstName}
            onChange={onChange}
            variant="outlined"
            margin="normal"
            required
            fullWidth
            label="First Name"
            autoFocus
          />
          <TextField
            name="lastName"
            value={lastName}
            onChange={onChange}
            variant="outlined"
            margin="normal"
            required
            fullWidth
            label="Last Name"
          />
          <TextField
            name="email"
            value={email}
            onChange={onChange}
            variant="outlined"
            margin="normal"
            required
            fullWidth
            label="Email Address"
            type="email"
          />
          <TextField
            name="password"
            value={password}
            onChange={onChange}
            variant="outlined"
            margin="normal"
            required
            fullWidth
            label="Password"
            type="password"
          />
          <FormControl fullWidth margin="normal" required>
            <InputLabel id="role-select-label">Registering as</InputLabel>
            <Select
              labelId="role-select-label"
              name="role"
              value={role}
              onChange={onChange}
              label="Registering as"
            >
              <MenuItem value="parent">Parent</MenuItem>
              <MenuItem value="clinician">Clinician</MenuItem>
              <MenuItem value="therapist">Therapist</MenuItem>
            </Select>
          </FormControl>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Sign Up'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default RegisterPage;
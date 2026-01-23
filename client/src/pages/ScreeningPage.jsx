// client/src/pages/ScreeningPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../services/api';
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  Paper,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  CircularProgress,
  Alert,
} from '@mui/material';
import { CloudUpload } from '@mui/icons-material';

const ScreeningPage = () => {
  const [formData, setFormData] = useState({
    childName: '',
    childAge: '',
    video: null,
    eyeContact: '',
    responseToName: '',
    gestures: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { childName, childAge, video, eyeContact, responseToName, gestures } = formData;

  const onChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: files ? files[0] : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Create a FormData object to send the file and other data
    const data = new FormData();
    data.append('childName', childName);
    data.append('childAge', childAge);
    data.append('video', video);
    data.append('eyeContact', eyeContact);
    data.append('responseToName', responseToName);
    data.append('gestures', gestures);

    // Get the user token from localStorage
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data', // Important for file uploads
          Authorization: `Bearer ${userInfo.token}`, // Add the token to the header
        },
      };

      const response = await axios.post(
        `${API_URL}/api/screenings`,
        data,
        config
      );

      console.log('Screening submitted successfully:', response.data);
      // On success, navigate to the dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during submission.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4, mb: 4 }}>
        <Typography component="h1" variant="h4" gutterBottom>
          Early Screening Submission
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Please provide the following information to initiate the AI-powered screening process.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={onSubmit}>
          {/* Child Information */}
          <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Child Information</Typography>
          <TextField
            fullWidth
            label="Child's Name"
            name="childName"
            value={childName}
            onChange={onChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Child's Age (in months)"
            name="childAge"
            value={childAge}
            onChange={onChange}
            margin="normal"
            type="number"
            required
          />

          {/* Video Upload */}
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Behavioral Video</Typography>
          <Button
            variant="outlined"
            component="label"
            startIcon={<CloudUpload />}
            sx={{ mb: 2 }}
          >
            Upload Video of Child (e.g., 2-5 minute play session)
            <input
              type="file"
              hidden
              accept="video/*"
              name="video"
              onChange={onChange}
            />
          </Button>
          {video && (
            <Typography variant="body2" sx={{ ml: 2 }}>
              Selected file: {video.name}
            </Typography>
          )}

          {/* Questionnaire */}
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Behavioral Questionnaire</Typography>
          <FormControl component="fieldset" sx={{ mt: 2, mb: 1 }}>
            <FormLabel component="legend">How often does the child make eye contact?</FormLabel>
            <RadioGroup
              row
              name="eyeContact"
              value={eyeContact}
              onChange={onChange}
            >
              <FormControlLabel value="often" control={<Radio />} label="Often" />
              <FormControlLabel value="sometimes" control={<Radio />} label="Sometimes" />
              <FormControlLabel value="rarely" control={<Radio />} label="Rarely" />
            </RadioGroup>
          </FormControl>

          <FormControl component="fieldset" sx={{ mt: 2, mb: 1 }}>
            <FormLabel component="legend">How often does the child respond to their name?</FormLabel>
            <RadioGroup
              row
              name="responseToName"
              value={responseToName}
              onChange={onChange}
            >
              <FormControlLabel value="often" control={<Radio />} label="Often" />
              <FormControlLabel value="sometimes" control={<Radio />} label="Sometimes" />
              <FormControlLabel value="rarely" control={<Radio />} label="Rarely" />
            </RadioGroup>
          </FormControl>

          <FormControl component="fieldset" sx={{ mt: 2, mb: 3 }}>
            <FormLabel component="legend">How often does the child use gestures (e.g., pointing, waving)?</FormLabel>
            <RadioGroup
              row
              name="gestures"
              value={gestures}
              onChange={onChange}
            >
              <FormControlLabel value="often" control={<Radio />} label="Often" />
              <FormControlLabel value="sometimes" control={<Radio />} label="Sometimes" />
              <FormControlLabel value="rarely" control={<Radio />} label="Rarely" />
            </RadioGroup>
          </FormControl>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            disabled={loading || !video} // Disable if loading or no video selected
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit Screening'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default ScreeningPage;
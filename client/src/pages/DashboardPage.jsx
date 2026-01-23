// client/src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../services/api';
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  CardActions,
  Chip,
  CircularProgress,
  Alert,
  Grid,
  Paper,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ScreeningDetailsModal from '../components/ScreeningDetailsModal';
import { TrendingUp, Assignment, Person, CheckCircle } from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [screenings, setScreenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedScreening, setSelectedScreening] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchScreenings = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get(`${API_URL}/api/screenings`, config);
        setScreenings(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch screenings');
      } finally {
        setLoading(false);
      }
    };
    fetchScreenings();
  }, []);

  const getRiskColor = (score) => {
    if (score < 30) return 'success';
    if (score < 70) return 'warning';
    return 'error';
  };

  const handleOpenModal = (screening) => {
    setSelectedScreening(screening);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedScreening(null);
    setIsModalOpen(false);
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ m: 4 }}>{error}</Alert>;

  return (
    // This Box now controls the padding for the entire page content
    <Box sx={{ width: '100%', p: 3 }}>
      {/* KPI Cards Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Person sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{user.firstName}</Typography>
                  <Typography variant="body2">Welcome back!</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Assignment sx={{ fontSize: 40, color: 'text.secondary', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{screenings.length}</Typography>
                  <Typography variant="body2" color="text.secondary">Total Screenings</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <CheckCircle sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{screenings.filter(s => s.status === 'processed').length}</Typography>
                  <Typography variant="body2" color="text.secondary">Completed</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <TrendingUp sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">
                    {screenings.length > 0 ? Math.max(...screenings.map(s => s.aiAnalysisResults.riskScore)) : 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">Highest Risk Score</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Risk Score Trend Chart */}
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" gutterBottom>Risk Score Trend</Typography>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={screenings.map(s => ({ name: s.questionnaireResponses?.childName || 'Screening', score: s.aiAnalysisResults.riskScore, date: new Date(s.createdAt).toLocaleDateString(), }))}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} name="Risk Score" />
          </LineChart>
        </ResponsiveContainer>
      </Paper>

      {/* Main Content Section */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h2">Recent Screening History</Typography>
        <Button variant="contained" size="large" onClick={() => navigate('/screening')}>Submit New Screening</Button>
      </Box>

      <Grid container spacing={3}>
        {screenings.length === 0 ? (
          <Grid item xs={12}>
            <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ p: 4 }}>You have not submitted any screenings yet.</Typography>
          </Grid>
        ) : (
          screenings.map((screening) => (
            <Grid item xs={12} md={6} lg={4} key={screening._id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="div">{screening.questionnaireResponses?.childName || 'Unknown Child'}</Typography>
                  <Typography sx={{ mb: 1.5 }} color="text.secondary">Age: {screening.questionnaireResponses?.childAge || 'N/A'} months</Typography>
                  <Typography variant="body2">Submitted on: {new Date(screening.createdAt).toLocaleDateString()}</Typography>
                  <Box sx={{ mt: 2 }}>
                    <Chip label={`Risk Score: ${screening.aiAnalysisResults?.riskScore || 'N/A'}`} color={getRiskColor(screening.aiAnalysisResults?.riskScore)} sx={{ mr: 1 }} />
                    <Chip label={`Status: ${screening.status}`} variant="outlined" />
                  </Box>
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => handleOpenModal(screening)}>View Details</Button>
                </CardActions>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      <ScreeningDetailsModal screening={selectedScreening} open={isModalOpen} onClose={handleCloseModal} />
    </Box>
  );
};

export default DashboardPage;
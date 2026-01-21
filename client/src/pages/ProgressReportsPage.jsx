// client/src/pages/ProgressReportsPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import ScreeningDetailsModal from '../components/ScreeningDetailsModal';
import { Visibility } from '@mui/icons-material';
import { visuallyHidden } from '@mui/utils';

const headCells = [
  { id: 'childName', label: "Child's Name" },
  { id: 'submissionDate', label: 'Submission Date' },
  { id: 'age', label: 'Age (months)' },
  { id: 'riskScore', label: 'Risk Score' },
  { id: 'status', label: 'Status' },
  { id: 'actions', label: 'Actions' },
];

const ProgressReportsPage = () => {
  const { user } = useAuth();
  const [screenings, setScreenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedScreening, setSelectedScreening] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchScreenings = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };

        const { data } = await axios.get('http://localhost:5000/api/screenings', config);
        setScreenings(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch screenings.');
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

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error" sx={{ m: 4 }}>{error}</Alert>;
  }

  return (
    <Box sx={{ width: '100%', p: 3 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Progress Reports
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        A detailed history of all submitted screenings.
      </Typography>

      <Paper sx={{ width: '100%', mb: 2 }}>
        <TableContainer>
          <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle" size="medium">
            <TableHead>
              <TableRow>
                {headCells.map((headCell) => (
                  <TableCell key={headCell.id} sortDirection={false}>
                    {headCell.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {screenings.map((screening) => {
                const labelId = `enhanced-table-checkbox-${screening._id}`;

                return (
                  <TableRow hover tabIndex={-1} key={screening._id}>
                    <TableCell component="th" id={labelId} scope="row" padding="normal">
                      {screening.questionnaireResponses?.childName || 'Unknown Child'}
                    </TableCell>
                    <TableCell>{new Date(screening.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>{screening.questionnaireResponses?.childAge || 'N/A'}</TableCell>
                    <TableCell>
                      <Chip
                        label={screening.aiAnalysisResults?.riskScore || 'N/A'}
                        color={getRiskColor(screening.aiAnalysisResults?.riskScore)}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip label={screening.status} variant="outlined" />
                    </TableCell>
                    <TableCell>
                      <Tooltip title="View Details">
                        <IconButton onClick={() => handleOpenModal(screening)}>
                          <Visibility />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <ScreeningDetailsModal
        screening={selectedScreening}
        open={isModalOpen}
        onClose={handleCloseModal}
      />
    </Box>
  );
};

export default ProgressReportsPage;
// client/src/components/ScreeningDetailsModal.jsx
import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';

const ScreeningDetailsModal = ({ screening, open, onClose }) => {
  if (!screening) return null;

  const getRiskColor = (score) => {
    if (score < 30) return 'success';
    if (score < 70) return 'warning';
    return 'error';
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Screening Details</DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6">
            {screening.questionnaireResponses?.childName || 'Unknown Child'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Submitted on {new Date(screening.createdAt).toLocaleString()}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* AI Analysis Results */}
        <Typography variant="subtitle1" gutterBottom>
          AI Analysis Results
        </Typography>
        <Box sx={{ mb: 2 }}>
          <Chip
            label={`Risk Score: ${screening.aiAnalysisResults?.riskScore || 'N/A'}`}
            color={getRiskColor(screening.aiAnalysisResults?.riskScore)}
            sx={{ mr: 1, mb: 1 }}
          />
          <Chip
            label={`Confidence: ${(screening.aiAnalysisResults?.confidence * 100).toFixed(0)}%`}
            variant="outlined"
            sx={{ mr: 1, mb: 1 }}
          />
        </Box>
        <Typography variant="body2" gutterBottom>
          Key Markers Identified:
        </Typography>
        <List dense>
          {screening.aiAnalysisResults?.keyMarkers.map((marker, index) => (
            <ListItem key={index}>
              <ListItemText primary={`• ${marker}`} />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        {/* Questionnaire Responses */}
        <Typography variant="subtitle1" gutterBottom>
          Questionnaire Responses
        </Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Child's Age" secondary={`${screening.questionnaireResponses?.childAge || 'N/A'} months`} />
          </ListItem>
          <ListItem>
            <ListItemText primary="Eye Contact" secondary={screening.questionnaireResponses?.eyeContact || 'N/A'} />
          </ListItem>
          <ListItem>
            <ListItemText primary="Response to Name" secondary={screening.questionnaireResponses?.responseToName || 'N/A'} />
          </ListItem>
          <ListItem>
            <ListItemText primary="Use of Gestures" secondary={screening.questionnaireResponses?.gestures || 'N/A'} />
          </ListItem>
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ScreeningDetailsModal;
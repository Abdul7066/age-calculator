// src/components/ResultDisplay.jsx
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Divider,
  Grid,
  LinearProgress,
  Chip
} from '@mui/material';
import { Cake, Event, Today } from '@mui/icons-material';

const ResultDisplay = ({ ageData }) => {
  const { age, detailedAge, nextBirthday, birthDate } = ageData;
  
  // Calculate progress to next birthday (0-100%)
  const progressToNextBirthday = ((365 - nextBirthday.daysUntil) / 365) * 100;

  return (
    <Card elevation={2} sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          <Today sx={{ mr: 1, verticalAlign: 'middle' }} />
          Your Age Details
        </Typography>

        {/* Main Age Display */}
        <Box textAlign="center" sx={{ mb: 3, p: 2, bgcolor: 'primary.50', borderRadius: 2 }}>
          <Typography variant="h2" component="div" color="primary" fontWeight="bold">
            {age}
          </Typography>
          <Typography variant="h6" color="text.secondary">
            years old
          </Typography>
        </Box>

        {/* Detailed Age Breakdown */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom color="text.secondary">
            DETAILED BREAKDOWN
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Box textAlign="center" sx={{ p: 1 }}>
                <Typography variant="h6" color="primary">{detailedAge.years}</Typography>
                <Typography variant="caption" color="text.secondary">Years</Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box textAlign="center" sx={{ p: 1 }}>
                <Typography variant="h6" color="secondary">{detailedAge.months}</Typography>
                <Typography variant="caption" color="text.secondary">Months</Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box textAlign="center" sx={{ p: 1 }}>
                <Typography variant="h6" color="info.main">{detailedAge.days}</Typography>
                <Typography variant="caption" color="text.secondary">Days</Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box textAlign="center" sx={{ p: 1 }}>
                <Typography variant="h6" color="warning.main">{detailedAge.totalDays}</Typography>
                <Typography variant="caption" color="text.secondary">Total Days</Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Birth Date Info */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom color="text.secondary">
            BIRTH INFORMATION
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Event sx={{ mr: 1, color: 'text.secondary' }} />
            <Typography variant="body2">
              Born on: <strong>{birthDate}</strong>
            </Typography>
          </Box>
        </Box>

        {/* Next Birthday */}
        <Box>
          <Typography variant="subtitle2" gutterBottom color="text.secondary">
            NEXT BIRTHDAY
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Cake sx={{ mr: 1, color: 'primary.main' }} />
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="body2" gutterBottom>
                <strong>{nextBirthday.date}</strong>
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {nextBirthday.daysUntil} days to go
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ mt: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Birthday Progress
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {Math.round(progressToNextBirthday)}%
              </Typography>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={progressToNextBirthday} 
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>
        </Box>

        {/* Fun Stats */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" gutterBottom color="text.secondary">
            FUN STATISTICS
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip 
              label={`${Math.floor(detailedAge.totalHours).toLocaleString()} hours`} 
              size="small" 
              variant="outlined" 
            />
            <Chip 
              label={`${Math.floor(detailedAge.totalMinutes).toLocaleString()} minutes`} 
              size="small" 
              variant="outlined" 
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ResultDisplay;
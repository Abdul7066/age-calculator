// src/components/AgeCalculator.jsx
import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  Alert
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { CalendarToday, Cake, AccessTime } from '@mui/icons-material';
import dayjs from 'dayjs';
import { calculateAge, calculateDetailedAge, getNextBirthday } from '../utils/ageCalculations';
import ResultDisplay from './ResultDisplay';

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState(null);
  const [ageData, setAgeData] = useState(null);
  const [error, setError] = useState('');

  const handleCalculateAge = () => {
    if (!birthDate) {
      setError('Please select your birth date');
      return;
    }

    if (birthDate.isAfter(dayjs())) {
      setError('Birth date cannot be in the future');
      return;
    }

    setError('');
    const today = dayjs();
    const age = calculateAge(birthDate, today);
    const detailedAge = calculateDetailedAge(birthDate, today);
    const nextBirthday = getNextBirthday(birthDate);

    setAgeData({
      age,
      detailedAge,
      nextBirthday,
      birthDate: birthDate.format('MMMM DD, YYYY'),
      dayOfWeek: birthDate.format('dddd')
    });
  };

  const handleReset = () => {
    setBirthDate(null);
    setAgeData(null);
    setError('');
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Box textAlign="center" mb={4}>
            <Cake sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography variant="h3" component="h1" gutterBottom color="primary">
              Age Calculator
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Calculate your exact age and get detailed information
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    <CalendarToday sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Select Your Birth Date
                  </Typography>
                  
                  <Box sx={{ mt: 2, mb: 3 }}>
                    <DatePicker
                      label="Birth Date"
                      value={birthDate}
                      onChange={(newValue) => setBirthDate(newValue)}
                      maxDate={dayjs()}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          variant: 'outlined'
                        }
                      }}
                    />
                  </Box>

                  {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                      {error}
                    </Alert>
                  )}

                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Button
                      variant="contained"
                      onClick={handleCalculateAge}
                      sx={{ flex: 1, minWidth: 120 }}
                    >
                      Calculate Age
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleReset}
                      sx={{ flex: 1, minWidth: 120 }}
                    >
                      Reset
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              {ageData ? (
                <ResultDisplay ageData={ageData} />
              ) : (
                <Card elevation={2} sx={{ height: '100%' }}>
                  <CardContent sx={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    height: '100%',
                    color: 'text.secondary'
                  }}>
                    <AccessTime sx={{ fontSize: 64, mb: 2, opacity: 0.3 }} />
                    <Typography variant="h6" align="center">
                      Select your birth date to see your age details
                    </Typography>
                  </CardContent>
                </Card>
              )}
            </Grid>
          </Grid>

          {ageData && (
            <Box mt={4}>
              <Typography variant="h6" gutterBottom>
                Quick Facts
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip 
                  label={`Born on ${ageData.dayOfWeek}`} 
                  variant="outlined" 
                  color="primary" 
                />
                <Chip 
                  label={`${ageData.detailedAge.totalDays} days old`} 
                  variant="outlined" 
                  color="secondary" 
                />
                <Chip 
                  label={`${Math.floor(ageData.detailedAge.totalHours)} hours lived`} 
                  variant="outlined" 
                  color="info" 
                />
              </Box>
            </Box>
          )}
        </Paper>
      </Container>
    </LocalizationProvider>
  );
};

export default AgeCalculator;
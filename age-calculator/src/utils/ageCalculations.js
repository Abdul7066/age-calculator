// src/utils/ageCalculations.js
import dayjs from 'dayjs';

export const calculateAge = (birthDate, currentDate = dayjs()) => {
  return currentDate.diff(birthDate, 'year');
};

export const calculateDetailedAge = (birthDate, currentDate = dayjs()) => {
  const years = currentDate.diff(birthDate, 'year');
  const months = currentDate.diff(birthDate.add(years, 'year'), 'month');
  const days = currentDate.diff(birthDate.add(years, 'year').add(months, 'month'), 'day');
  
  const totalDays = currentDate.diff(birthDate, 'day');
  const totalHours = currentDate.diff(birthDate, 'hour');
  const totalMinutes = currentDate.diff(birthDate, 'minute');
  const totalSeconds = currentDate.diff(birthDate, 'second');

  return {
    years,
    months,
    days,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds
  };
};

export const getNextBirthday = (birthDate, currentDate = dayjs()) => {
  const currentYear = currentDate.year();
  let nextBirthday = birthDate.year(currentYear);
  
  // If this year's birthday has already passed, get next year's birthday
  if (nextBirthday.isBefore(currentDate, 'day') || nextBirthday.isSame(currentDate, 'day')) {
    nextBirthday = nextBirthday.add(1, 'year');
  }
  
  const daysUntil = nextBirthday.diff(currentDate, 'day');
  
  return {
    date: nextBirthday.format('MMMM DD, YYYY'),
    daysUntil: daysUntil
  };
};

export const formatAge = (ageData) => {
  const { years, months, days } = ageData;
  let result = '';
  
  if (years > 0) result += `${years} year${years > 1 ? 's' : ''}`;
  if (months > 0) {
    if (result) result += ', ';
    result += `${months} month${months > 1 ? 's' : ''}`;
  }
  if (days > 0) {
    if (result) result += ', ';
    result += `${days} day${days > 1 ? 's' : ''}`;
  }
  
  return result || '0 days';
};
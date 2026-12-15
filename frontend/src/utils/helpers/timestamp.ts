import moment from 'moment';

export const updateCurrentTimestamp = () => {
  localStorage.setItem('timestamp', `${moment().unix()}`);
};

export const getCurrentTimestamp = () => {
  const timestamp = localStorage.getItem('timestamp');

  if (!timestamp) {
    updateCurrentTimestamp();
  }
  return localStorage.getItem('timestamp');
};

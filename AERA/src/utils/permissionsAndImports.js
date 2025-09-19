// utils/permissionsAndImports.js
import { Audio } from 'expo-av'; // for mic permission
const knowledgeBase = require('../assets/knowledgeBase.json');
import { fetchOutbreakAlerts, fetchVaccinationSchedule } from '../services/healthApi';

// Request microphone permission
export const getMicPermission = async () => {
  try {
    const { status } = await Audio.requestPermissionsAsync();
    if (status !== 'granted') {
      alert('Microphone permission is required!');
      return false;
    }
    return true;
  } catch (error) {
    console.error('Mic permission error:', error);
    return false;
  }
};

// Example wrapper: fetch health info (outbreaks + vaccination)
export const getHealthInfo = async (pincode) => {
  try {
    const outbreaks = await fetchOutbreakAlerts();
    const vaccines = await fetchVaccinationSchedule(pincode);

    return {
      knowledgeBase,
      outbreaks,
      vaccines,
    };
  } catch (err) {
    console.error('Health info fetch error:', err);
    return null;
  }
};

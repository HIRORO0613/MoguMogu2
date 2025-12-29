import { MealLog, WeightLog, UserProfile } from '../types';

// The URL you got from deploying the Google Apps Script
// Vite uses import.meta.env for environment variables
const API_URL = import.meta.env.VITE_API_URL || ""; 

export const api = {
  async syncGetData(userId: string) {
    if (!API_URL) return null;
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'GET_DATA', userId }),
      });
      return await res.json();
    } catch (e) {
      console.error("API Error", e);
      return null;
    }
  },

  async saveMeal(userId: string, log: MealLog) {
    if (!API_URL) return;
    // Don't wait for response to speed up UI
    fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'SAVE_MEAL', userId, data: log }),
    }).catch(e => console.error(e));
  },

  async deleteMeal(userId: string, id: string) {
    if (!API_URL) return;
    fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'DELETE_MEAL', userId, id }),
    }).catch(e => console.error(e));
  },

  async saveWeight(userId: string, log: WeightLog) {
    if (!API_URL) return;
    fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'SAVE_WEIGHT', userId, data: log }),
    }).catch(e => console.error(e));
  },

  async deleteWeight(userId: string, id: string) {
    if (!API_URL) return;
    fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'DELETE_WEIGHT', userId, id }),
    }).catch(e => console.error(e));
  },

  async saveProfile(userId: string, profile: UserProfile) {
    if (!API_URL) return;
    // Remove name for privacy before sending
    const { name, ...safeProfile } = profile;
    fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'SAVE_PROFILE', userId, data: safeProfile }),
    }).catch(e => console.error(e));
  }
};
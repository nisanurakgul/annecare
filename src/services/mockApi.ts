import { MOCK_USER, MOCK_GLUCOSE, MOCK_MEALS, MOCK_ACTIVITIES, MOCK_EDUCATION, MOCK_GOALS } from '../data/mockData';
import { GlucoseEntry, MealEntry, ActivityEntry, EducationContent, UserProfile, GoalState } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const apiService = {
  getUserProfile: async (): Promise<UserProfile> => {
    await delay(600);
    const stored = localStorage.getItem('@annecare_profile');
    return stored ? JSON.parse(stored) : MOCK_USER;
  },

  getGlucoseEntries: async (): Promise<GlucoseEntry[]> => {
    await delay(800);
    const stored = localStorage.getItem('@annecare_glucose');
    return stored ? JSON.parse(stored) : MOCK_GLUCOSE;
  },

  saveGlucoseEntry: async (entry: GlucoseEntry): Promise<void> => {
    await delay(500);
    const entries = await apiService.getGlucoseEntries();
    const updated = [entry, ...entries];
    localStorage.setItem('@annecare_glucose', JSON.stringify(updated));
  },

  getMeals: async (): Promise<MealEntry[]> => {
    await delay(700);
    const stored = localStorage.getItem('@annecare_meals');
    return stored ? JSON.parse(stored) : MOCK_MEALS;
  },

  saveMeal: async (meal: MealEntry): Promise<void> => {
    await delay(500);
    const meals = await apiService.getMeals();
    const updated = [meal, ...meals];
    localStorage.setItem('@annecare_meals', JSON.stringify(updated));
  },

  getActivities: async (): Promise<ActivityEntry[]> => {
    await delay(600);
    const stored = localStorage.getItem('@annecare_activities');
    return stored ? JSON.parse(stored) : MOCK_ACTIVITIES;
  },

  toggleActivity: async (id: string): Promise<void> => {
    await delay(300);
    const activities = await apiService.getActivities();
    const updated = activities.map(a => a.id === id ? { ...a, completed: !a.completed } : a);
    localStorage.setItem('@annecare_activities', JSON.stringify(updated));
  },

  getEducationList: async (): Promise<EducationContent[]> => {
    await delay(500);
    return MOCK_EDUCATION;
  },

  getEducationDetail: async (id: string): Promise<EducationContent | undefined> => {
    await delay(400);
    return MOCK_EDUCATION.find(e => e.id === id);
  },

  getGoals: async (): Promise<GoalState> => {
    await delay(400);
    const stored = localStorage.getItem('@annecare_goals');
    return stored ? JSON.parse(stored) : MOCK_GOALS;
  },

  updateWater: async (amount: number): Promise<void> => {
    const goals = await apiService.getGoals();
    const updated = { ...goals, waterMl: goals.waterMl + amount };
    localStorage.setItem('@annecare_goals', JSON.stringify(updated));
  }
};

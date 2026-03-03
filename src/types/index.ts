export type GlucoseState = 'Açlık' | 'Tok';

export interface GlucoseEntry {
  id: string;
  datetime: string;
  valueMgDl: number;
  state: GlucoseState;
  note?: string;
  insulinDose?: string;
}

export interface FoodItem {
  name: string;
  portion: string;
  calories: number;
  carbs: number;
}

export type MealType = 'Sabah' | 'Öğle' | 'Akşam' | 'Ara';

export interface MealEntry {
  id: string;
  datetime: string;
  mealType: MealType;
  items: FoodItem[];
  totalCalories: number;
  totalCarbs: number;
}

export type ActivityType = 'Yürüyüş' | 'Esneme' | 'Nefes' | 'Yoga';

export interface ActivityEntry {
  id: string;
  date: string;
  type: ActivityType;
  durationMin: number;
  completed: boolean;
}

export interface GoalState {
  waterMl: number;
  steps: number;
  glucoseChecks: number;
  mealsLogged: number;
  updatedAt: string;
}

export interface UserProfile {
  name: string;
  pregnancyWeek: number;
  riskMode: 'Normal' | 'GDM';
  targetRanges: {
    fastingMin: number;
    fastingMax: number;
    postMealMin: number;
    postMealMax: number;
  };
}

export interface EducationContent {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  imageUrl: string;
}

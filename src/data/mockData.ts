import { EducationContent, GlucoseEntry, MealEntry, ActivityEntry, UserProfile, GoalState } from '../types';

export const MOCK_USER: UserProfile = {
  name: 'Sibel Karakoç',
  pregnancyWeek: 24,
  riskMode: 'GDM',
  targetRanges: {
    fastingMin: 70,
    fastingMax: 95,
    postMealMin: 100,
    postMealMax: 140,
  }
};

export const MOCK_GOALS: GoalState = {
  waterMl: 1200,
  steps: 4500,
  glucoseChecks: 2,
  mealsLogged: 2,
  updatedAt: new Date().toISOString(),
};

export const MOCK_GLUCOSE: GlucoseEntry[] = [
  { id: '1', datetime: '2024-03-01T08:00:00Z', valueMgDl: 88, state: 'Açlık', note: 'İyi hissettim' },
  { id: '2', datetime: '2024-03-01T10:00:00Z', valueMgDl: 132, state: 'Tok', note: 'Kahvaltı sonrası' },
  { id: '3', datetime: '2024-03-02T08:30:00Z', valueMgDl: 92, state: 'Açlık' },
  { id: '4', datetime: '2024-03-02T10:30:00Z', valueMgDl: 145, state: 'Tok', note: 'Biraz yüksek' },
];

export const MOCK_MEALS: MealEntry[] = [
  {
    id: 'm1',
    datetime: '2024-03-02T08:00:00Z',
    mealType: 'Sabah',
    items: [
      { name: 'Yumurta', portion: '1 adet', calories: 70, carbs: 1 },
      { name: 'Peynir', portion: '30g', calories: 90, carbs: 1 },
      { name: 'Tam Buğday Ekmeği', portion: '1 dilim', calories: 80, carbs: 15 },
    ],
    totalCalories: 240,
    totalCarbs: 17,
  },
];

export const MOCK_ACTIVITIES: ActivityEntry[] = [
  { id: 'a1', date: '2024-03-01', type: 'Yürüyüş', durationMin: 30, completed: true },
  { id: 'a2', date: '2024-03-02', type: 'Yoga', durationMin: 20, completed: true },
  { id: 'a3', date: '2024-03-03', type: 'Nefes', durationMin: 10, completed: false },
];

export const MOCK_EDUCATION: EducationContent[] = [
  {
    id: 'e1',
    title: 'GDM Nedir?',
    category: 'Genel Bilgi',
    summary: 'Gestasyonel diyabet hakkında temel bilgiler.',
    content: 'Gestasyonel diyabet, gebelik sırasında ortaya çıkan ve genellikle doğumdan sonra düzelen bir kan şekeri yüksekliğidir. Bebeğin gelişimi için kan şekeri takibi çok önemlidir...',
    imageUrl: 'https://picsum.photos/seed/pregnancy1/400/200',
  },
  {
    id: 'e2',
    title: 'Sağlıklı Beslenme İpuçları',
    category: 'Beslenme',
    summary: 'Gebelikte dengeli beslenme rehberi.',
    content: 'Az az sık sık yemek, kompleks karbonhidratları tercih etmek ve protein alımına dikkat etmek kan şekerini dengede tutar...',
    imageUrl: 'https://picsum.photos/seed/food1/400/200',
  },
  {
    id: 'e3',
    title: 'Egzersiz ve Gebelik',
    category: 'Aktivite',
    summary: 'Hangi egzersizler güvenli?',
    content: 'Yürüyüş, yüzme ve hamile yogası gebelikte en güvenli aktivitelerdir. Ancak başlamadan önce mutlaka doktorunuza danışmalısınız...',
    imageUrl: 'https://picsum.photos/seed/yoga1/400/200',
  },
];

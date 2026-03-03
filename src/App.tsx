import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm, Controller } from 'react-hook-form';
import { 
  Home, 
  Activity, 
  Utensils, 
  BookOpen, 
  Target, 
  Settings as SettingsIcon,
  Plus,
  ChevronLeft,
  Droplets,
  Bell,
  MessageCircle,
  Phone,
  LogOut,
  ArrowRight,
  Info
} from 'lucide-react';
import { AppScreen, AppCard, PrimaryButton, IconTile, Chip, LoadingState, EmptyState } from './components/Common';
import { apiService } from './services/mockApi';
import { GlucoseEntry, MealEntry, ActivityEntry, EducationContent, UserProfile, GoalState } from './types';
import dayjs from 'dayjs';
import 'dayjs/locale/tr';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

dayjs.locale('tr');

// --- Navigation Types ---
type Screen = 
  | 'onboarding' 
  | 'dashboard' 
  | 'glucose' 
  | 'glucose_add' 
  | 'nutrition' 
  | 'activity' 
  | 'education' 
  | 'education_detail' 
  | 'goals' 
  | 'settings'
  | 'emergency';

// --- Main App Component ---
export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [selectedEducationId, setSelectedEducationId] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const profile = await apiService.getUserProfile();
      setUser(profile);
      setLoading(false);
    };
    init();
  }, []);

  const navigate = (screen: Screen, params?: any) => {
    if (screen === 'education_detail' && params?.id) {
      setSelectedEducationId(params.id);
    }
    setCurrentScreen(screen);
  };

  if (loading) return <AppScreen><LoadingState /></AppScreen>;

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-0 sm:p-4">
      {/* Mobile Frame Simulation */}
      <div className="w-full max-w-md bg-white shadow-2xl overflow-hidden relative h-[100vh] sm:h-[850px] sm:rounded-[40px] border-[8px] border-gray-800">
        <AnimatePresence mode="wait">
          {currentScreen === 'onboarding' && <OnboardingScreen onComplete={() => navigate('dashboard')} />}
          {currentScreen === 'dashboard' && <DashboardScreen navigate={navigate} user={user!} />}
          {currentScreen === 'glucose' && <GlucoseScreen navigate={navigate} user={user!} />}
          {currentScreen === 'glucose_add' && <GlucoseAddScreen navigate={navigate} user={user!} />}
          {currentScreen === 'nutrition' && <NutritionScreen navigate={navigate} />}
          {currentScreen === 'activity' && <ActivityScreen navigate={navigate} />}
          {currentScreen === 'education' && <EducationScreen navigate={navigate} />}
          {currentScreen === 'education_detail' && <EducationDetailScreen id={selectedEducationId!} navigate={navigate} />}
          {currentScreen === 'goals' && <GoalsScreen navigate={navigate} />}
          {currentScreen === 'settings' && <SettingsScreen navigate={navigate} user={user!} />}
          {currentScreen === 'emergency' && <EmergencyScreen navigate={navigate} />}
        </AnimatePresence>

        {/* Bottom Tab Bar (Only on main screens) */}
        {['dashboard', 'glucose', 'nutrition', 'activity', 'education', 'goals', 'settings'].includes(currentScreen) && (
          <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 px-6 py-4 flex justify-between items-center z-50">
            <TabItem icon={<Home size={22} />} active={currentScreen === 'dashboard'} onClick={() => navigate('dashboard')} />
            <TabItem icon={<Activity size={22} />} active={currentScreen === 'glucose'} onClick={() => navigate('glucose')} />
            <TabItem icon={<Utensils size={22} />} active={currentScreen === 'nutrition'} onClick={() => navigate('nutrition')} />
            <TabItem icon={<BookOpen size={22} />} active={currentScreen === 'education'} onClick={() => navigate('education')} />
            <TabItem icon={<SettingsIcon size={22} />} active={currentScreen === 'settings'} onClick={() => navigate('settings')} />
          </div>
        )}
      </div>
    </div>
  );
}

const TabItem = ({ icon, active, onClick }: { icon: React.ReactNode; active: boolean; onClick: () => void }) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`p-2 rounded-xl transition-all ${active ? 'bg-[#FF7E8B] text-white shadow-md' : 'text-[#B2BEC3]'}`}
  >
    {icon}
  </motion.button>
);

// --- Screen Components ---

const OnboardingScreen = ({ onComplete }: { onComplete: () => void }) => (
  <AppScreen className="justify-center items-center p-10 text-center gap-8">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg"
    >
      <span className="text-6xl">🤰</span>
    </motion.div>
    <div className="space-y-4">
      <h1 className="text-4xl font-bold text-white drop-shadow-sm">AnneCare</h1>
      <p className="text-white/90 text-lg">Gebelikte yol arkadaşınız. Sağlıklı bir gelecek için her adımda yanınızdayız.</p>
    </div>
    <PrimaryButton onClick={onComplete} className="bg-white text-[#FF7E8B] mt-10">
      Hadi Başlayalım <ArrowRight size={20} />
    </PrimaryButton>
  </AppScreen>
);

const DashboardScreen = ({ navigate, user }: { navigate: (s: Screen, params?: any) => void; user: UserProfile }) => {
  const [goals, setGoals] = useState<GoalState | null>(null);

  useEffect(() => {
    apiService.getGoals().then(setGoals);
  }, []);

  return (
    <AppScreen className="p-6 pb-24 overflow-y-auto">
      <header className="flex justify-between items-center mb-8 pt-4">
        <div>
          <p className="text-white/80 text-sm font-medium">Hafta {user.pregnancyWeek}</p>
          <h1 className="text-2xl font-bold text-white">Merhaba, {user.name.split(' ')[0]} 👋</h1>
        </div>
        <button onClick={() => navigate('settings')} className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white">
          <SettingsIcon size={24} />
        </button>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <AppCard className="bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-2">
            <Activity size={16} className="text-[#FF7E8B]" />
            <span className="text-xs font-bold text-[#636E72]">Ölçüm</span>
          </div>
          <p className="text-xl font-bold text-[#2D3436]">{goals?.glucoseChecks}/4</p>
          <div className="w-full h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-[#FF7E8B]" style={{ width: `${(goals?.glucoseChecks || 0) / 4 * 100}%` }} />
          </div>
        </AppCard>
        <AppCard className="bg-white/90 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-2">
            <Droplets size={16} className="text-[#0984E3]" />
            <span className="text-xs font-bold text-[#636E72]">Su</span>
          </div>
          <p className="text-xl font-bold text-[#2D3436]">{goals?.waterMl} ml</p>
          <div className="w-full h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-[#0984E3]" style={{ width: `${Math.min((goals?.waterMl || 0) / 2500 * 100, 100)}%` }} />
          </div>
        </AppCard>
      </div>

      {/* Grid Menu */}
      <div className="grid grid-cols-2 gap-4">
        <IconTile icon={<Activity size={28} />} label="Kan Şekeri" description="Takip & Grafik" onClick={() => navigate('glucose')} />
        <IconTile icon={<Utensils size={28} />} label="Beslenme" description="Öğün Günlüğü" onClick={() => navigate('nutrition')} />
        <IconTile icon={<Activity size={28} />} label="Aktivite" description="Egzersiz Planı" onClick={() => navigate('activity')} />
        <IconTile icon={<BookOpen size={28} />} label="Eğitim" description="Bilgi Rehberi" onClick={() => navigate('education')} />
        <IconTile icon={<Target size={28} />} label="Hedefler" description="Günlük İlerleme" onClick={() => navigate('goals')} />
        <IconTile icon={<Bell size={28} />} label="Bildirimler" description="Hatırlatıcılar" onClick={() => navigate('settings')} />
        <IconTile icon={<Info size={28} />} label="SSS" description="Sık Sorulanlar" onClick={() => navigate('education')} />
        <IconTile icon={<Phone size={28} />} label="Acil" description="Hızlı İletişim" onClick={() => navigate('emergency')} />
      </div>
    </AppScreen>
  );
};

const GlucoseScreen = ({ navigate, user }: { navigate: (s: Screen, params?: any) => void; user: UserProfile }) => {
  const [entries, setEntries] = useState<GlucoseEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'Hepsi' | 'Açlık' | 'Tok'>('Hepsi');

  useEffect(() => {
    apiService.getGlucoseEntries().then(data => {
      setEntries(data);
      setLoading(false);
    });
  }, []);

  const filteredEntries = entries.filter(e => filter === 'Hepsi' || e.state === filter);

  const chartData = [...entries].reverse().map(e => ({
    time: dayjs(e.datetime).format('DD/MM'),
    value: e.valueMgDl,
  }));

  return (
    <AppScreen withGradient={false} className="bg-[#F8F9FA] pb-24">
      <div className="bg-gradient-to-br from-[#FF9A9E] to-[#FAD0C4] p-6 pb-12 rounded-b-[40px] shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('dashboard')} className="text-white"><ChevronLeft size={28} /></button>
          <h1 className="text-2xl font-bold text-white">Kan Şekeri</h1>
        </div>
        
        {/* Chart Card */}
        <AppCard className="p-4 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="time" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis fontSize={10} tickLine={false} axisLine={false} domain={[60, 180]} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="value" stroke="#FF7E8B" strokeWidth={3} dot={{ r: 4, fill: '#FF7E8B' }} />
            </LineChart>
          </ResponsiveContainer>
        </AppCard>
      </div>

      <div className="p-6 -mt-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2">
            {(['Hepsi', 'Açlık', 'Tok'] as const).map(f => (
              <Chip key={f} label={f} active={filter === f} onClick={() => setFilter(f)} />
            ))}
          </div>
          <button onClick={() => navigate('glucose_add')} className="w-10 h-10 bg-[#FF7E8B] text-white rounded-full flex items-center justify-center shadow-md">
            <Plus size={24} />
          </button>
        </div>

        {loading ? <LoadingState /> : filteredEntries.length === 0 ? (
          <EmptyState message="Henüz kayıt bulunmuyor." onAction={() => navigate('glucose_add')} />
        ) : (
          <div className="space-y-4">
            {filteredEntries.map(entry => {
              const isHigh = entry.state === 'Açlık' ? entry.valueMgDl > user.targetRanges.fastingMax : entry.valueMgDl > user.targetRanges.postMealMax;
              const isLow = entry.valueMgDl < user.targetRanges.fastingMin;

              return (
                <AppCard key={entry.id} className="flex justify-between items-center border-l-4 border-[#FF7E8B]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${entry.state === 'Açlık' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                        {entry.state}
                      </span>
                      <span className="text-xs text-[#636E72]">{dayjs(entry.datetime).format('DD MMMM, HH:mm')}</span>
                    </div>
                    {entry.note && <p className="text-xs text-[#B2BEC3] italic">{entry.note}</p>}
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-bold ${isHigh ? 'text-red-500' : isLow ? 'text-blue-500' : 'text-[#2D3436]'}`}>
                      {entry.valueMgDl}
                    </p>
                    <span className="text-[10px] text-[#B2BEC3] font-bold uppercase">mg/dL</span>
                  </div>
                </AppCard>
              );
            })}
          </div>
        )}
      </div>
    </AppScreen>
  );
};

const GlucoseAddScreen = ({ navigate, user }: { navigate: (s: Screen, params?: any) => void; user: UserProfile }) => {
  const { control, handleSubmit, watch, formState: { isSubmitting } } = useForm<{
    value: string;
    state: 'Açlık' | 'Tok';
    note: string;
  }>({
    defaultValues: {
      value: '',
      state: 'Açlık',
      note: '',
    }
  });

  const [showAlert, setShowAlert] = useState<{ type: 'low' | 'high', message: string } | null>(null);
  const selectedState = watch('state');

  const onSubmit = async (data: any) => {
    const numValue = parseInt(data.value);
    const entry: GlucoseEntry = {
      id: Math.random().toString(36).substr(2, 9),
      datetime: new Date().toISOString(),
      valueMgDl: numValue,
      state: data.state,
      note: data.note,
    };

    await apiService.saveGlucoseEntry(entry);

    if (numValue < 70) {
      setShowAlert({ 
        type: 'low', 
        message: 'Kan şekeriniz düşük! Lütfen 15g hızlı karbonhidrat (ör: 1 bardak meyve suyu) tüketin ve 15 dk sonra tekrar ölçün.' 
      });
    } else if (data.state === 'Açlık' && numValue > user.targetRanges.fastingMax) {
      setShowAlert({ 
        type: 'high', 
        message: 'Açlık şekeriniz hedef aralığın üzerinde. Lütfen beslenme günlüğünüzü kontrol edin ve doktorunuza danışın.' 
      });
    } else if (data.state === 'Tok' && numValue > user.targetRanges.postMealMax) {
      setShowAlert({ 
        type: 'high', 
        message: 'Tokluk şekeriniz hedef aralığın üzerinde. Öğününüzdeki karbonhidrat miktarını gözden geçirin.' 
      });
    } else {
      navigate('glucose');
    }
  };

  return (
    <AppScreen className="p-6 bg-white" withGradient={false}>
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('glucose')} className="text-[#2D3436]"><ChevronLeft size={28} /></button>
        <h1 className="text-2xl font-bold text-[#2D3436]">Kayıt Ekle</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div>
          <label className="text-sm font-bold text-[#636E72] mb-3 block">Ölçüm Durumu</label>
          <Controller
            name="state"
            control={control}
            render={({ field }) => (
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => field.onChange('Açlık')}
                  className={`flex-1 py-4 rounded-2xl font-bold transition-all ${field.value === 'Açlık' ? 'bg-[#FF7E8B] text-white shadow-md' : 'bg-gray-50 text-[#636E72]'}`}
                >
                  Açlık
                </button>
                <button 
                  type="button"
                  onClick={() => field.onChange('Tok')}
                  className={`flex-1 py-4 rounded-2xl font-bold transition-all ${field.value === 'Tok' ? 'bg-[#FF7E8B] text-white shadow-md' : 'bg-gray-50 text-[#636E72]'}`}
                >
                  Tokluk
                </button>
              </div>
            )}
          />
        </div>

        <div>
          <label className="text-sm font-bold text-[#636E72] mb-3 block">Kan Şekeri Değeri (mg/dL)</label>
          <Controller
            name="value"
            control={control}
            rules={{ required: true, min: 20, max: 600 }}
            render={({ field }) => (
              <input 
                {...field}
                type="number" 
                placeholder="000"
                className="w-full text-5xl font-bold text-center py-6 border-b-2 border-gray-100 focus:border-[#FF7E8B] outline-none transition-all"
              />
            )}
          />
        </div>

        <div>
          <label className="text-sm font-bold text-[#636E72] mb-3 block">Not (Opsiyonel)</label>
          <Controller
            name="note"
            control={control}
            render={({ field }) => (
              <textarea 
                {...field}
                placeholder="Nasıl hissediyorsunuz? Ne yediniz?"
                className="w-full p-4 bg-gray-50 rounded-2xl text-[#2D3436] outline-none min-h-[100px]"
              />
            )}
          />
        </div>

        <PrimaryButton type="submit" isLoading={isSubmitting}>
          Kaydet
        </PrimaryButton>
      </form>

      {/* Alert Modal */}
      {showAlert && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-[100]">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[32px] p-8 text-center max-w-xs"
          >
            <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6 ${showAlert.type === 'low' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'}`}>
              <Info size={40} />
            </div>
            <h2 className="text-xl font-bold mb-4">{showAlert.type === 'low' ? 'Düşük Şeker Uyarısı' : 'Yüksek Şeker Uyarısı'}</h2>
            <p className="text-[#636E72] mb-8 leading-relaxed">{showAlert.message}</p>
            <PrimaryButton onClick={() => navigate('glucose')}>Anladım</PrimaryButton>
          </motion.div>
        </div>
      )}
    </AppScreen>
  );
};

const NutritionScreen = ({ navigate }: { navigate: (s: Screen, params?: any) => void }) => {
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.getMeals().then(data => {
      setMeals(data);
      setLoading(false);
    });
  }, []);

  return (
    <AppScreen withGradient={false} className="bg-[#F8F9FA] pb-24">
      <div className="bg-gradient-to-br from-[#FF9A9E] to-[#FAD0C4] p-6 pb-12 rounded-b-[40px] shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('dashboard')} className="text-white"><ChevronLeft size={28} /></button>
          <h1 className="text-2xl font-bold text-white">Beslenme Günlüğü</h1>
        </div>
        <AppCard className="flex justify-between items-center p-6">
          <div className="text-center flex-1 border-r border-gray-100">
            <p className="text-xs font-bold text-[#B2BEC3] uppercase mb-1">Kalori</p>
            <p className="text-xl font-bold text-[#2D3436]">1,450 / 2,200</p>
          </div>
          <div className="text-center flex-1">
            <p className="text-xs font-bold text-[#B2BEC3] uppercase mb-1">Karbonhidrat</p>
            <p className="text-xl font-bold text-[#2D3436]">180g / 250g</p>
          </div>
        </AppCard>
      </div>

      <div className="p-6 -mt-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-[#2D3436]">Bugünkü Öğünler</h2>
          <button className="text-[#FF7E8B] font-bold text-sm">+ Yeni Ekle</button>
        </div>

        {loading ? <LoadingState /> : (
          <div className="space-y-4">
            {meals.map(meal => (
              <AppCard key={meal.id} className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF0F0] flex items-center justify-center text-[#FF7E8B]">
                  <Utensils size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#2D3436]">{meal.mealType}</h3>
                  <p className="text-xs text-[#636E72]">{meal.items.map(i => i.name).join(', ')}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#FF7E8B]">{meal.totalCalories} kcal</p>
                  <p className="text-[10px] text-[#B2BEC3] font-bold uppercase">{meal.totalCarbs}g Karb</p>
                </div>
              </AppCard>
            ))}
          </div>
        )}
      </div>
    </AppScreen>
  );
};

const ActivityScreen = ({ navigate }: { navigate: (s: Screen, params?: any) => void }) => {
  const [activities, setActivities] = useState<ActivityEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.getActivities().then(data => {
      setActivities(data);
      setLoading(false);
    });
  }, []);

  const handleToggle = async (id: string) => {
    await apiService.toggleActivity(id);
    const updated = await apiService.getActivities();
    setActivities(updated);
  };

  return (
    <AppScreen withGradient={false} className="bg-[#F8F9FA] pb-24">
      <div className="bg-gradient-to-br from-[#FF9A9E] to-[#FAD0C4] p-6 pb-12 rounded-b-[40px] shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('dashboard')} className="text-white"><ChevronLeft size={28} /></button>
          <h1 className="text-2xl font-bold text-white">Aktivite</h1>
        </div>
        <div className="flex gap-4">
          <AppCard className="flex-1 p-4 text-center">
            <p className="text-xs font-bold text-[#B2BEC3] uppercase mb-1">Süre</p>
            <p className="text-xl font-bold text-[#2D3436]">50 dk</p>
          </AppCard>
          <AppCard className="flex-1 p-4 text-center">
            <p className="text-xs font-bold text-[#B2BEC3] uppercase mb-1">Tamamlanan</p>
            <p className="text-xl font-bold text-[#2D3436]">2 / 3</p>
          </AppCard>
        </div>
      </div>

      <div className="p-6 -mt-6">
        <h2 className="text-lg font-bold text-[#2D3436] mb-6">Günlük Plan</h2>
        {loading ? <LoadingState /> : (
          <div className="space-y-4">
            {activities.map(activity => (
              <AppCard 
                key={activity.id} 
                className={`flex items-center gap-4 border-2 transition-all ${activity.completed ? 'border-[#88D8C0] bg-[#F0FFF4]' : 'border-transparent'}`}
                onClick={() => handleToggle(activity.id)}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${activity.completed ? 'bg-[#88D8C0] text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <Activity size={24} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold ${activity.completed ? 'text-[#00B894] line-through' : 'text-[#2D3436]'}`}>{activity.type}</h3>
                  <p className="text-xs text-[#636E72]">{activity.durationMin} dakika</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${activity.completed ? 'bg-[#00B894] border-[#00B894] text-white' : 'border-gray-200'}`}>
                  {activity.completed && <Plus size={16} className="rotate-45" />}
                </div>
              </AppCard>
            ))}
          </div>
        )}
      </div>
    </AppScreen>
  );
};

const EducationScreen = ({ navigate }: { navigate: (s: Screen, params?: any) => void }) => {
  const [list, setList] = useState<EducationContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.getEducationList().then(data => {
      setList(data);
      setLoading(false);
    });
  }, []);

  return (
    <AppScreen withGradient={false} className="bg-[#F8F9FA] pb-24">
      <div className="bg-gradient-to-br from-[#FF9A9E] to-[#FAD0C4] p-6 pb-8 rounded-b-[40px] shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate('dashboard')} className="text-white"><ChevronLeft size={28} /></button>
          <h1 className="text-2xl font-bold text-white">Eğitim Rehberi</h1>
        </div>
        <p className="text-white/90 text-sm">Gebelikte sağlığınız için uzman görüşleri.</p>
      </div>

      <div className="p-6">
        {loading ? <LoadingState /> : (
          <div className="space-y-6">
            {list.map(item => (
              <motion.div 
                key={item.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('education_detail', { id: item.id })}
                className="bg-white rounded-[24px] overflow-hidden shadow-soft cursor-pointer"
              >
                <img src={item.imageUrl} alt={item.title} className="w-full h-40 object-cover" referrerPolicy="no-referrer" />
                <div className="p-5">
                  <span className="text-[10px] font-bold text-[#FF7E8B] uppercase tracking-wider">{item.category}</span>
                  <h3 className="text-lg font-bold text-[#2D3436] mt-1">{item.title}</h3>
                  <p className="text-xs text-[#636E72] mt-2 line-clamp-2">{item.summary}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppScreen>
  );
};

const EducationDetailScreen = ({ id, navigate }: { id: string; navigate: (s: Screen, params?: any) => void }) => {
  const [content, setContent] = useState<EducationContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.getEducationDetail(id).then(data => {
      setContent(data || null);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <AppScreen><LoadingState /></AppScreen>;
  if (!content) return <AppScreen><EmptyState message="İçerik bulunamadı." onAction={() => navigate('education')} actionLabel="Geri Dön" /></AppScreen>;

  return (
    <AppScreen withGradient={false} className="bg-white pb-10 overflow-y-auto">
      <div className="relative h-64">
        <img src={content.imageUrl} alt={content.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <button 
          onClick={() => navigate('education')} 
          className="absolute top-6 left-6 w-10 h-10 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-white"
        >
          <ChevronLeft size={24} />
        </button>
      </div>
      <div className="p-8 -mt-10 bg-white rounded-t-[40px] relative">
        <span className="text-xs font-bold text-[#FF7E8B] uppercase tracking-widest">{content.category}</span>
        <h1 className="text-3xl font-bold text-[#2D3436] mt-2 mb-6">{content.title}</h1>
        <div className="prose prose-sm text-[#636E72] leading-relaxed">
          {content.content.split('\n').map((p, i) => <p key={i} className="mb-4">{p}</p>)}
        </div>
      </div>
    </AppScreen>
  );
};

const GoalsScreen = ({ navigate }: { navigate: (s: Screen, params?: any) => void }) => {
  const [goals, setGoals] = useState<GoalState | null>(null);

  useEffect(() => {
    apiService.getGoals().then(setGoals);
  }, []);

  const handleWater = async () => {
    await apiService.updateWater(250);
    const updated = await apiService.getGoals();
    setGoals(updated);
  };

  return (
    <AppScreen withGradient={false} className="bg-[#F8F9FA] pb-24">
      <div className="bg-gradient-to-br from-[#FF9A9E] to-[#FAD0C4] p-6 pb-12 rounded-b-[40px] shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('dashboard')} className="text-white"><ChevronLeft size={28} /></button>
          <h1 className="text-2xl font-bold text-white">Günlük Hedefler</h1>
        </div>
        <AppCard className="p-6 text-center">
          <p className="text-sm font-bold text-[#B2BEC3] uppercase mb-2">Genel İlerleme</p>
          <p className="text-4xl font-bold text-[#FF7E8B]">75%</p>
          <div className="w-full h-3 bg-gray-100 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-[#FF7E8B]" style={{ width: '75%' }} />
          </div>
        </AppCard>
      </div>

      <div className="p-6 -mt-6 space-y-4">
        <AppCard className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center">
            <Droplets size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[#2D3436]">Su Tüketimi</h3>
            <p className="text-xs text-[#636E72]">{goals?.waterMl} / 2500 ml</p>
          </div>
          <button onClick={handleWater} className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-md">
            <Plus size={20} />
          </button>
        </AppCard>

        <AppCard className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
            <Activity size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[#2D3436]">Adım Sayısı</h3>
            <p className="text-xs text-[#636E72]">{goals?.steps} / 8000 adım</p>
          </div>
          <div className="text-emerald-500 font-bold">56%</div>
        </AppCard>

        <AppCard className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
            <Activity size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[#2D3436]">Şeker Ölçümü</h3>
            <p className="text-xs text-[#636E72]">{goals?.glucoseChecks} / 4 ölçüm</p>
          </div>
          <div className="text-orange-500 font-bold">50%</div>
        </AppCard>
      </div>
    </AppScreen>
  );
};

const SettingsScreen = ({ navigate, user }: { navigate: (s: Screen) => void; user: UserProfile }) => (
  <AppScreen withGradient={false} className="bg-[#F8F9FA] pb-24">
    <div className="bg-white p-6 pt-12 border-b border-gray-100">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('dashboard')} className="text-[#2D3436]"><ChevronLeft size={28} /></button>
        <h1 className="text-2xl font-bold text-[#2D3436]">Profil & Ayarlar</h1>
      </div>
      <div className="flex items-center gap-6">
        <div className="w-20 h-20 rounded-[28px] bg-gradient-to-br from-[#FF9A9E] to-[#FAD0C4] flex items-center justify-center text-white text-3xl font-bold">
          {user.name[0]}
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#2D3436]">{user.name}</h2>
          <p className="text-sm text-[#636E72]">{user.pregnancyWeek}. Hafta • {user.riskMode} Modu</p>
        </div>
      </div>
    </div>

    <div className="p-6 space-y-6">
      <div>
        <h3 className="text-xs font-bold text-[#B2BEC3] uppercase tracking-widest mb-4">Uygulama Ayarları</h3>
        <div className="space-y-2">
          <SettingsItem icon={<Bell size={18} />} label="Bildirim Hatırlatıcıları" />
          <SettingsItem icon={<Target size={18} />} label="Hedef Aralıkları Düzenle" />
          <SettingsItem icon={<BookOpen size={18} />} label="Verilerimi Dışa Aktar (PDF)" />
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold text-[#B2BEC3] uppercase tracking-widest mb-4">Hesap</h3>
        <div className="space-y-2">
          <SettingsItem icon={<LogOut size={18} />} label="Çıkış Yap" variant="danger" />
        </div>
      </div>
    </div>
  </AppScreen>
);

const SettingsItem = ({ icon, label, variant = 'default' }: { icon: React.ReactNode; label: string; variant?: 'default' | 'danger' }) => (
  <AppCard className="flex items-center justify-between py-4 px-5">
    <div className={`flex items-center gap-4 ${variant === 'danger' ? 'text-red-500' : 'text-[#2D3436]'}`}>
      {icon}
      <span className="font-semibold">{label}</span>
    </div>
    <ArrowRight size={16} className="text-[#B2BEC3]" />
  </AppCard>
);

const EmergencyScreen = ({ navigate }: { navigate: (s: Screen) => void }) => (
  <AppScreen className="p-6 justify-center">
    <div className="bg-white rounded-[40px] p-8 text-center shadow-2xl">
      <div className="w-24 h-24 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-8">
        <Phone size={48} />
      </div>
      <h1 className="text-3xl font-bold text-[#2D3436] mb-4">Acil İletişim</h1>
      <p className="text-[#636E72] mb-10 leading-relaxed">Kendinizi kötü hissediyorsanız veya bir sorunuz varsa hızlıca iletişime geçin.</p>
      
      <div className="space-y-4">
        <PrimaryButton className="bg-[#25D366] border-none" onClick={() => window.open('https://wa.me/905000000000')}>
          <MessageCircle size={22} /> WhatsApp'tan Yaz
        </PrimaryButton>
        <PrimaryButton className="bg-red-500 border-none" onClick={() => window.open('tel:112')}>
          <Phone size={22} /> Doktoru Ara
        </PrimaryButton>
        <PrimaryButton variant="outline" onClick={() => navigate('dashboard')}>
          Geri Dön
        </PrimaryButton>
      </div>
    </div>
  </AppScreen>
);

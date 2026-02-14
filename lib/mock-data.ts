export interface HeartRatePoint {
  time: string;
  bpm: number;
}

export interface SleepStage {
  stage: string;
  hours: number;
  color: string;
}

export interface NutrientData {
  name: string;
  current: number;
  goal: number;
  color: string;
}

export interface WeeklyData {
  day: string;
  value: number;
}

export const generateHeartRateData = (): HeartRatePoint[] => {
  return Array.from({ length: 24 }, (_, i) => {
    const isNight = i < 6 || i > 22;
    const isActive = i >= 7 && i <= 9 || i >= 17 && i <= 19;
    const base = isNight ? 55 : isActive ? 80 : 65;
    const variance = isNight ? 8 : isActive ? 15 : 12;
    return {
      time: `${i.toString().padStart(2, "0")}:00`,
      bpm: Math.floor(base + Math.random() * variance),
    };
  });
};

export const generateWeeklyHeartRate = (): WeeklyData[] => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    value: Math.floor(62 + Math.random() * 12),
  }));
};

export const getSleepStages = (): SleepStage[] => [
  { stage: "Deep", hours: 2.1, color: "#A8B5FF" },
  { stage: "REM", hours: 1.8, color: "#FF6B9D" },
  { stage: "Light", hours: 2.8, color: "#FFE66D" },
  { stage: "Awake", hours: 0.8, color: "#666666" },
];

export const getWeeklySleep = (): WeeklyData[] => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    value: +(6 + Math.random() * 2.5).toFixed(1),
  }));
};

export const getNutrients = (): NutrientData[] => [
  { name: "Protein", current: 95, goal: 120, color: "#FF6B9D" },
  { name: "Carbs", current: 220, goal: 250, color: "#FFE66D" },
  { name: "Fat", current: 55, goal: 65, color: "#A8B5FF" },
  { name: "Fiber", current: 18, goal: 25, color: "#7DFFB3" },
];

export const getMealLog = () => [
  { meal: "Breakfast", calories: 420, time: "07:30", items: "Oatmeal, Banana, Coffee" },
  { meal: "Lunch", calories: 680, time: "12:15", items: "Grilled Chicken, Brown Rice, Salad" },
  { meal: "Snack", calories: 180, time: "15:30", items: "Greek Yogurt, Almonds" },
  { meal: "Dinner", calories: 570, time: "19:00", items: "Salmon, Sweet Potato, Broccoli" },
];

export const getHydrationLog = () => [
  { time: "07:00", amount: 250, type: "Water" },
  { time: "09:30", amount: 200, type: "Coffee" },
  { time: "11:00", amount: 300, type: "Water" },
  { time: "13:00", amount: 250, type: "Water" },
  { time: "15:30", amount: 200, type: "Tea" },
  { time: "17:00", amount: 200, type: "Water" },
  { time: "19:30", amount: 200, type: "Water" },
];

export const getWeeklyHydration = (): WeeklyData[] => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    value: Math.floor(1400 + Math.random() * 800),
  }));
};

export const getWeeklySteps = (): WeeklyData[] => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    value: Math.floor(5000 + Math.random() * 8000),
  }));
};

export const getWeeklyActivity = (): { day: string; move: number; exercise: number; stand: number }[] => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    move: +(0.4 + Math.random() * 0.6).toFixed(2),
    exercise: +(0.2 + Math.random() * 0.8).toFixed(2),
    stand: +(0.5 + Math.random() * 0.5).toFixed(2),
  }));
};

export const getTodayMetrics = () => ({
  heartRate: { current: 72, min: 58, max: 95, avg: 68, resting: 62 },
  sleep: { score: 85, hours: 7.5, deep: 2.1, rem: 1.8, light: 2.8, awake: 0.8 },
  nutrition: { intake: 1850, burn: 2200, goal: 2000, protein: 95, carbs: 220, fat: 55 },
  hydration: { current: 1600, goal: 2500 },
  recovery: { percentage: 78 },
  activity: {
    move: 0.75,
    exercise: 0.50,
    stand: 0.90,
    moveCalories: 380,
    moveGoal: 500,
    exerciseMinutes: 15,
    exerciseGoal: 30,
    standHours: 9,
    standGoal: 10,
  },
  steps: { current: 8547, goal: 10000 },
});

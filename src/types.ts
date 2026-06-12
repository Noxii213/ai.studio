export type TabType = 'home' | 'career' | 'reading' | 'games' | 'meal-assistant';

export interface Book {
  id: string;
  category: 'HUMANITIES' | 'TECH' | 'DESIGN' | 'PHILOSOPHY';
  title: string;
  author: string;
  dateStart: string;
  dateEnd: string;
  quote: string;
  tags: string[];
  coverUrl: string;
}

export interface Activity {
  id: string;
  category: string;
  period: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  icon?: string;
  accent?: boolean;
}

export interface Meal {
  id: string;
  dayOfWeek: string;
  date: string;
  menu: string[];
  kcals: number;
  nutrients: {
    protein: string; // e.g. "28g"
    carbs: string;   // e.g. "120g"
    fat: string;     // e.g. "15g"
    vitamin: string; // e.g. "A, C"
  };
  specialTag?: string; // e.g. "체려증진식", "수험생 영양식"
}

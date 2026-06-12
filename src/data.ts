import { Book, Activity, Meal } from './types';

export const BOOKS_DATA: Book[] = [
  {
    id: '1',
    category: 'TECH',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    dateStart: '2024.01',
    dateEnd: '2024.02',
    quote: '"지속 가능한 코드를 작성하는 것은 단순히 기능을 구현하는 것보다 훨씬 중요한 책임임을 깨달았다."',
    tags: ['Refactoring', 'Agile', 'Professionalism'],
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80' // Beautiful direct hotlink style, with fallback UI
  },
  {
    id: '2',
    category: 'HUMANITIES',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    dateStart: '2023.11',
    dateEnd: '2023.12',
    quote: '"인간의 역사를 관통하는 상상력의 힘이 현대 문명을 어떻게 빚어냈는지에 대한 거시적 관점을 얻었다."',
    tags: ['Evolution', 'Anthropology', 'History'],
    coverUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '3',
    category: 'DESIGN',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    dateStart: '2023.09',
    dateEnd: '2023.10',
    quote: '"기술보다 사용자를 먼저 생각하는 \'인간 중심 디자인\'의 본질을 깊이 있게 이해하게 되었다."',
    tags: ['UX/UI', 'Psychology', 'Usability'],
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '4',
    category: 'PHILOSOPHY',
    title: 'Meditation',
    author: 'Marcus Aurelius',
    dateStart: '2023.07',
    dateEnd: '2023.08',
    quote: '"통제할 수 있는 것과 없는 것을 구분하는 스토아적 지혜가 삶의 중심을 잡는 데 큰 도움을 주었다."',
    tags: ['Stoicism', 'Self-Reflection', 'Classic'],
    coverUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '5',
    category: 'TECH',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    dateStart: '2023.05',
    dateEnd: '2023.06',
    quote: '"가장 복잡한 연산 문제를 깔끔한 효율성 문제로 정형화하는 알고리즘적 사고의 쾌감을 알게 되었다."',
    tags: ['Complexity', 'Data Structures', 'Sorting'],
    coverUrl: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '6',
    category: 'HUMANITIES',
    title: 'Guns, Germs, and Steel',
    author: 'Jared Diamond',
    dateStart: '2023.03',
    dateEnd: '2023.04',
    quote: '"위치적 우연과 환경적 조건이 인류 역사의 방향을 좌우했다는 통찰은 기술의 사회적 책임에 무거운 시사점을 던진다."',
    tags: ['Geopolitics', 'Culture', 'Global History'],
    coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '7',
    category: 'DESIGN',
    title: "Don't Make Me Think",
    author: 'Steve Krug',
    dateStart: '2023.01',
    dateEnd: '2023.02',
    quote: '"좋은 디자인이란 설명이 필요 없이 사용자가 직관적으로 원하는 길을 찾아가도록 돕는 투명한 지도와도 같다."',
    tags: ['Web Usability', 'Interaction', 'User Flow'],
    coverUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=600&q=80'
  }
];

export const ACTIVITIES_DATA: Activity[] = [
  {
    id: '1',
    category: '2023 교내 AI 경진대회',
    period: '2023 교내 AI 경진대회',
    title: '대상 수상: 지능형 급식 도우미 설계',
    description: '교내 데이터베이스를 활용하여 학생들의 영양 균형과 선호도를 고려한 식단 추천 알고리즘을 개발했습니다.',
    tags: ['Nutrient Balance', 'Student Preferences', 'Data Matching'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '2',
    category: 'GitHub Open Source',
    period: '2023 - Present',
    title: 'GitHub Open Source',
    description: '전 세계 개발자들과 소통하며 500+ 커밋 달성',
    tags: ['Contributed to React-Native'],
    icon: 'code'
  },
  {
    id: '3',
    category: '클럽 활동',
    period: '2023 - 2024',
    title: '학문 탐구',
    description: "교내 정보 동아리 'Byte' 부장 역임 (2023-2024)",
    tags: ['Leadership', 'CS Mentoring', 'Club Expo'],
    icon: 'school'
  },
  {
    id: '4',
    category: '글로벌 교류',
    period: '2024 Summer',
    title: 'Global Vision 2024',
    description: 'MIT Summer Program 수료 및 자율주행 드론 제어 로직 프로젝트 수행',
    tags: ['Drone Control', 'Autonomous Systems', 'MIT Collab'],
    icon: 'flight_takeoff',
    accent: true
  }
];

export const MEALS_DATA: Meal[] = [
  {
    id: 'mon',
    dayOfWeek: '월요일',
    date: '2026-06-08',
    menu: ['차수수밥', '쇠고기미역국', '돈육간장불고기', '두부조림', '배추김치', '아이스망고'],
    kcals: 720,
    nutrients: {
      protein: '28g',
      carbs: '95g',
      fat: '16g',
      vitamin: 'Vitamin A, C, Calcium'
    },
    specialTag: '균형 영양식'
  },
  {
    id: 'tue',
    dayOfWeek: '화요일',
    date: '2026-06-09',
    menu: ['현미전골밥', '해물순두부찌개', '닭봉데리야끼구이', '감자채볶음', '석박지', '유기농식혜'],
    kcals: 685,
    nutrients: {
      protein: '31g',
      carbs: '88g',
      fat: '14g',
      vitamin: 'Vitamin B1, Iron'
    },
    specialTag: '수험생 집중식'
  },
  {
    id: 'wed',
    dayOfWeek: '수요일',
    date: '2026-06-10',
    menu: ['날치알김치볶음밥', '팽이버섯된장국', '수제치즈돈까스', '오이피클', '배추김치', '수박생과일주스'],
    kcals: 810,
    nutrients: {
      protein: '25g',
      carbs: '115g',
      fat: '23g',
      vitamin: 'Vitamin C, Potassium'
    },
    specialTag: '인기 특식'
  },
  {
    id: 'thu',
    dayOfWeek: '목요일',
    date: '2026-06-11',
    menu: ['보리밥', '맑은만둣국', '안동찜닭', '부추부침개', '알타리김치', '골드키위'],
    kcals: 740,
    nutrients: {
      protein: '29g',
      carbs: '98g',
      fat: '15g',
      vitamin: 'Vitamin E, Fibers'
    },
    specialTag: '전통 건강식'
  },
  {
    id: 'fri',
    dayOfWeek: '금요일',
    date: '2026-06-12',
    menu: ['기장밥', '삼계탕', '임연수구이', '매콤떡볶이', '깍두기', '방울토마토컵'],
    kcals: 790,
    nutrients: {
      protein: '35g',
      carbs: '90g',
      fat: '18g',
      vitamin: 'Amino Acids, Zinc'
    },
    specialTag: '기력 강화 보양식'
  }
];

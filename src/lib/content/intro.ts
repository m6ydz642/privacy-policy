import type { Locale } from '$lib/routes';

export type IntroContent = {
  locale: Locale;
  htmlLang: string;
  title: string;
  description: string;
  navAria: string;
  nav: {
    home: string;
    game: string;
    guide: string;
    privacy: string;
    langSwitch: string;
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    lead: string;
    ctaExplore: string;
    ctaPrivacy: string;
    pills: string[];
    pillsAria: string;
  };
  featuresAria: string;
  features: {
    id: string;
    tag: string;
    titleBefore: string;
    titleHighlight: string;
    highlightPink?: boolean;
    body: string;
    bullets: string[];
    reverse?: boolean;
    image: string;
    imageAlt: string;
  }[];
  highlightsAria: string;
  highlights: { title: string; body: string }[];
  footer: {
    appName: string;
    privacy: string;
    copyright: string;
  };
};

export const introKo: IntroContent = {
  locale: 'ko',
  htmlLang: 'ko',
  title: 'N-Back 트레이닝 — 앱 소개',
  description: 'N-Back 트레이닝 — 기억력과 집중력을 위한 두뇌 훈련 앱',
  navAria: '주요 링크',
  nav: {
    home: '홈',
    game: '게임',
    guide: '가이드',
    privacy: '개인정보 처리방침',
    langSwitch: 'English',
  },
  hero: {
    eyebrow: 'N-BACK / TRAINING',
    titleBefore: '매일 만나는',
    titleHighlight: 'N-Back 트레이닝',
    lead: '기억력과 집중력을 위한 두뇌 훈련. 작업기억력 · 집중력 · 인지기능 향상을 한 앱에서.',
    ctaExplore: '앱 둘러보기',
    ctaPrivacy: '개인정보 처리방침',
    pills: ['작업기억력', '2-Back ~ 5-Back', '훈련 가이드', '다크 테마 UI'],
    pillsAria: '핵심 키워드',
  },
  featuresAria: '앱 화면 소개',
  features: [
    {
      id: 'home',
      tag: 'HOME',
      titleBefore: '매일 만나는 ',
      titleHighlight: 'N-Back 트레이닝',
      body: '기억력과 집중력을 위한 두뇌 훈련을 간단한 홈 화면에서 시작하세요.',
      bullets: [
        '게임 시작 — N-Back 훈련을 바로 시작합니다',
        '훈련 가이드 — 방법, 효과, 연습 팁을 한곳에서 확인',
        '작업기억력 · 집중력 · 인지기능 향상을 한눈에 안내',
      ],
      image: 'home.png',
      imageAlt: 'N-Back 트레이닝 앱 홈 화면: 게임 시작과 훈련 가이드 메뉴',
    },
    {
      id: 'game',
      tag: 'GAME',
      titleBefore: '기억하고 판단하는 ',
      titleHighlight: 'N-Back 게임',
      body: '2-Back부터 5-Back까지 단계별 훈련으로 난이도를 조절합니다.',
      bullets: [
        '현재 자극이 N라운드 전과 같은지 O / X로 빠르게 판단',
        '진행, 정답, 오답을 실시간으로 확인',
        'N 값을 바꿔 기억 범위와 난이도를 직접 선택',
      ],
      reverse: true,
      image: 'game.png',
      imageAlt: '3-Back 게임 화면: 숫자 자극과 일치·불일치 버튼, N 선택',
    },
    {
      id: 'guide',
      tag: 'GUIDE',
      titleBefore: '처음이라도 쉽게 ',
      titleHighlight: '훈련 가이드',
      highlightPink: true,
      body: '게임 방법과 N-Back의 원리를 한눈에 익힐 수 있습니다.',
      bullets: [
        '플레이 화면 예시로 O(일치) / X(불일치) 규칙을 시각적으로 설명',
        'N-Back이 무엇인지, N 값이 커질수록 어떻게 어려워지는지 안내',
        '처음 사용자도 바로 연습할 수 있도록 구성',
      ],
      image: 'guide.png',
      imageAlt: '훈련 가이드 화면: N-Back 플레이 예시와 설명',
    },
  ],
  highlightsAria: '앱 특징 요약',
  highlights: [
    {
      title: '인지 훈련',
      body: '연속되는 자극을 기억하며 N 단계 이전과 비교하는 과학적으로 알려진 과제 기반 훈련입니다.',
    },
    {
      title: '단계별 난이도',
      body: '2-Back부터 5-Back까지 선택해 자신의 수준에 맞춰 점진적으로 도전할 수 있습니다.',
    },
    {
      title: '가이드 내장',
      body: '별도 검색 없이 앱 안에서 규칙과 팁을 확인하고 바로 훈련으로 이어갈 수 있습니다.',
    },
  ],
  footer: {
    appName: 'N-Back 트레이닝',
    privacy: '개인정보 처리방침',
    copyright: '© N-Back Training',
  },
};

export const introEn: IntroContent = {
  locale: 'en',
  htmlLang: 'en',
  title: 'N-Back Training — App Overview',
  description: 'N-Back Training — brain training for memory and focus',
  navAria: 'Main links',
  nav: {
    home: 'Home',
    game: 'Game',
    guide: 'Guide',
    privacy: 'Privacy Policy',
    langSwitch: '한국어',
  },
  hero: {
    eyebrow: 'N-BACK / TRAINING',
    titleBefore: 'Your daily',
    titleHighlight: 'N-Back training',
    lead: 'Brain training for memory and focus—working memory, attention, and cognitive skills in one app.',
    ctaExplore: 'Explore the app',
    ctaPrivacy: 'Privacy Policy',
    pills: ['Working memory', '2-Back ~ 5-Back', 'Training guide', 'Dark theme UI'],
    pillsAria: 'Key highlights',
  },
  featuresAria: 'App screens',
  features: [
    {
      id: 'home',
      tag: 'HOME',
      titleBefore: 'Your daily ',
      titleHighlight: 'N-Back training',
      body: 'Start memory and focus training from a simple home screen.',
      bullets: [
        'Start Game — jump straight into N-Back training',
        'Training Guide — rules, benefits, and practice tips in one place',
        'Working memory, focus, and cognitive improvement at a glance',
      ],
      image: 'home.png',
      imageAlt: 'N-Back home screen with Start Game and Training Guide',
    },
    {
      id: 'game',
      tag: 'GAME',
      titleBefore: 'Remember and decide in ',
      titleHighlight: 'N-Back',
      body: 'Step through 2-Back to 5-Back to match your skill level.',
      bullets: [
        'Decide quickly with O / X whether the current stimulus matches N rounds ago',
        'Track progress, correct answers, and mistakes in real time',
        'Change N to adjust memory load and difficulty',
      ],
      reverse: true,
      image: 'game.png',
      imageAlt: '3-Back game screen with stimulus and match buttons',
    },
    {
      id: 'guide',
      tag: 'GUIDE',
      titleBefore: 'Easy to start — ',
      titleHighlight: 'training guide',
      highlightPink: true,
      body: 'Learn how to play and how N-Back works at a glance.',
      bullets: [
        'Play screen examples explain O (match) and X (no match)',
        'What N-Back is and why higher N is harder',
        'Designed so first-time users can practice right away',
      ],
      image: 'guide.png',
      imageAlt: 'Training guide with play example and explanation',
    },
  ],
  highlightsAria: 'Feature summary',
  highlights: [
    {
      title: 'Cognitive training',
      body: 'A well-known task-based workout: remember ongoing stimuli and compare them to N steps back.',
    },
    {
      title: 'Gradual difficulty',
      body: 'Choose 2-Back through 5-Back and progress at your own pace.',
    },
    {
      title: 'Built-in guide',
      body: 'Read rules and tips in the app—no extra searching—then start training.',
    },
  ],
  footer: {
    appName: 'N-Back Training',
    privacy: 'Privacy Policy',
    copyright: '© N-Back Training',
  },
};
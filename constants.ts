
import { ChartDataPoint, RadarDataPoint, ScatterDataPoint, ContentItem, UserProfile, FunnelDataPoint } from './types';

// Market Growth Data (Derived from "Netflix CAGR 7.17% vs Disney 0.30%")
export const MARKET_GROWTH_DATA: ChartDataPoint[] = [
  { name: '2015', value: 100, value2: 100 },
  { name: '2017', value: 130, value2: 110 },
  { name: '2019', value: 160, value2: 125 },
  { name: '2021', value: 210, value2: 115 },
  { name: '2023', value: 250, value2: 108 },
  { name: '2025', value: 295, value2: 105 },
];

// Competitor Comparison Data
export const COMPETITOR_SHARE_DATA: ChartDataPoint[] = [
  { name: 'Netflix', value: 8.4, label: '1위 (유료 OTT)' },
  { name: 'YouTube', value: 9.7, label: '1위 (전체)' },
  { name: 'Disney+', value: 2.1, label: '정체' },
  { name: 'Prime Video', value: 3.2, label: '성장' },
  { name: 'Hulu', value: 2.4, label: '감소' },
  { name: 'Others', value: 5.6, label: '파편화' },
];

export const OPERATING_MARGIN_DATA: ChartDataPoint[] = [
  { name: 'Netflix', value: 22, label: '압도적 흑자' },
  { name: 'Disney (DTC)', value: -2, label: '손익분기점 부근' },
  { name: 'Warner (Max)', value: 4, label: '소폭 흑자' },
  { name: 'Paramount', value: -12, label: '적자 지속' },
];

// NEW: Competitor Trends Time Series Data
export const COMPETITOR_TRENDS = {
  subscribers: [
    { year: '2019', Netflix: 167, DisneyPlus: 26.5, PrimeVideo: 150, Hulu: 30 },
    { year: '2020', Netflix: 203, DisneyPlus: 73.7, PrimeVideo: 175, Hulu: 39 },
    { year: '2021', Netflix: 221, DisneyPlus: 118.1, PrimeVideo: 200, Hulu: 45 },
    { year: '2022', Netflix: 230, DisneyPlus: 164.2, PrimeVideo: 205, Hulu: 48 },
    { year: '2023', Netflix: 260, DisneyPlus: 150.2, PrimeVideo: 210, Hulu: 49 },
    { year: '2024', Netflix: 282, DisneyPlus: 153.0, PrimeVideo: 215, Hulu: 51 }, // Est
  ],
  arpu: [
    { year: '2019', Netflix: 12.5, DisneyPlus: 5.56, PrimeVideo: 7.0, Hulu: 11.0 },
    { year: '2020', Netflix: 13.2, DisneyPlus: 4.03, PrimeVideo: 7.5, Hulu: 11.5 },
    { year: '2021', Netflix: 14.5, DisneyPlus: 4.08, PrimeVideo: 8.0, Hulu: 12.5 },
    { year: '2022', Netflix: 15.8, DisneyPlus: 5.95, PrimeVideo: 8.5, Hulu: 13.0 },
    { year: '2023', Netflix: 16.6, DisneyPlus: 7.14, PrimeVideo: 9.0, Hulu: 14.0 },
    { year: '2024', Netflix: 17.5, DisneyPlus: 8.20, PrimeVideo: 9.5, Hulu: 15.5 }, // Est
  ],
  revenue: [
    { year: '2019', Netflix: 20.1, DisneyPlus: 1.5, PrimeVideo: 12.0, Hulu: 4.5 },
    { year: '2020', Netflix: 25.0, DisneyPlus: 5.2, PrimeVideo: 15.5, Hulu: 7.2 },
    { year: '2021', Netflix: 29.7, DisneyPlus: 8.1, PrimeVideo: 18.0, Hulu: 9.6 },
    { year: '2022', Netflix: 31.6, DisneyPlus: 11.0, PrimeVideo: 19.5, Hulu: 10.7 },
    { year: '2023', Netflix: 33.7, DisneyPlus: 13.5, PrimeVideo: 21.0, Hulu: 11.2 },
    { year: '2024', Netflix: 38.5, DisneyPlus: 15.0, PrimeVideo: 23.0, Hulu: 12.0 }, // Est
  ],
  content_spend: [
    { year: '2019', Netflix: 13.9, DisneyPlus: 1.0, PrimeVideo: 6.0, Hulu: 2.5 },
    { year: '2020', Netflix: 11.8, DisneyPlus: 10.0, PrimeVideo: 7.0, Hulu: 3.0 },
    { year: '2021', Netflix: 17.0, DisneyPlus: 15.0, PrimeVideo: 9.0, Hulu: 4.0 },
    { year: '2022', Netflix: 16.8, DisneyPlus: 22.0, PrimeVideo: 12.0, Hulu: 4.5 }, // Disney Peak
    { year: '2023', Netflix: 17.0, DisneyPlus: 20.0, PrimeVideo: 10.0, Hulu: 4.0 }, // Cost Cutting
    { year: '2024', Netflix: 17.0, DisneyPlus: 18.0, PrimeVideo: 11.0, Hulu: 4.0 }, // Est
  ]
};

// Content Diversity (Derived from "Genre Variety Moat")
export const GENRE_DIVERSITY_DATA: RadarDataPoint[] = [
  { subject: '드라마', A: 100, B: 80, fullMark: 100 },
  { subject: '액션', A: 90, B: 70, fullMark: 100 },
  { subject: '다큐멘터리', A: 95, B: 40, fullMark: 100 },
  { subject: '리얼리티/예능', A: 85, B: 50, fullMark: 100 },
  { subject: '키즈', A: 70, B: 90, fullMark: 100 },
  { subject: '로컬 (K-콘텐츠)', A: 95, B: 30, fullMark: 100 },
];

// User Behavior (Derived from "Binge Engine")
export const WATCH_TIME_DATA: ChartDataPoint[] = [
  { name: '단편 영화', value: 25, label: '이탈 위험' },
  { name: '단기 시리즈', value: 45, label: '표준' },
  { name: '정주행 (시리즈)', value: 85, label: '충성 유저' },
];

// NEW: Time to Discovery vs Retention Data
export const DISCOVERY_RATE_DATA: ChartDataPoint[] = [
  { name: '1분', value: 92, value2: 2, label: '이상적' },
  { name: '3분', value: 85, value2: 5, label: '양호' },
  { name: '5분', value: 70, value2: 15, label: '주의' },
  { name: '10분', value: 45, value2: 40, label: '위험 (피로감)' },
  { name: '20분', value: 20, value2: 75, label: '이탈 확정' },
  { name: '30분+', value: 5, value2: 90, label: '서비스 종료' },
];

// NEW: Content Conversion Funnel Data
export const CONVERSION_FUNNEL_DATA: FunnelDataPoint[] = [
  { stage: '홈 화면 노출', users: 10000, conversion: 100, fill: '#888' },
  { stage: '상세 정보 클릭', users: 4500, conversion: 45, fill: '#60a5fa' },
  { stage: '재생 시작', users: 2900, conversion: 64, fill: '#fbbf24' },
  { stage: '1화 완주', users: 1800, conversion: 62, fill: '#f87171' },
  { stage: '시즌 완주', users: 1200, conversion: 66, fill: '#e50914' },
];

// NEW: Hooked Index Data (Completion probability by episode)
export const HOOKED_DATA: ChartDataPoint[] = [
  { name: '1화', value: 35, label: '탐색' },
  { name: '2화', value: 42, label: '관심' },
  { name: '3화', value: 70, label: '몰입 (임계점)' }, // Key insight
  { name: '4화', value: 78, label: '몰입' },
  { name: '5화', value: 85, label: '몰입' },
  { name: '6화', value: 91, label: '결말 임박' },
  { name: '7화', value: 94, label: '결말 임박' },
  { name: '8화', value: 98, label: '완주 확정' },
];

// NEW: Cross-Device Journey Data (Hourly traffic by device)
export const CROSS_DEVICE_DATA: ChartDataPoint[] = [
  { name: '06시', value: 10, value2: 2, label: '기상' },
  { name: '08시', value: 85, value2: 5, label: '출근 (모바일)' },
  { name: '10시', value: 30, value2: 8, label: '업무' },
  { name: '12시', value: 65, value2: 15, label: '점심' },
  { name: '14시', value: 35, value2: 10, label: '업무' },
  { name: '18시', value: 90, value2: 20, label: '퇴근 (모바일)' },
  { name: '20시', value: 40, value2: 85, label: '프라임 (TV)' },
  { name: '22시', value: 55, value2: 95, label: '휴식 (TV)' },
  { name: '24시', value: 70, value2: 30, label: '침대 (모바일)' },
];

// Churn Data (Derived from "14-day cliff")
export const CHURN_CLIFF_DATA: ChartDataPoint[] = [
  { name: '1일차', value: 0 },
  { name: '3일차', value: 2 },
  { name: '7일차', value: 5 },
  { name: '10일차', value: 8 },
  { name: '14일차 (절벽)', value: 45 },
  { name: '21일차', value: 75 },
];

// RFM Scatter Plot Data
export const RFM_SCATTER_DATA: ScatterDataPoint[] = [
  // Champions: High Frequency, Low Recency (Recent)
  { id: 'User-A1', recency: 1, frequency: 9.5, monetary: 450, segment: 'Champions' },
  { id: 'User-A2', recency: 2, frequency: 8.2, monetary: 380, segment: 'Champions' },
  { id: 'User-A3', recency: 3, frequency: 7.5, monetary: 410, segment: 'Champions' },
  { id: 'User-A4', recency: 1, frequency: 6.8, monetary: 320, segment: 'Champions' },
  { id: 'User-A5', recency: 5, frequency: 8.9, monetary: 500, segment: 'Champions' },
  { id: 'User-A6', recency: 2, frequency: 7.1, monetary: 360, segment: 'Champions' },

  // Potential Loyalist: Med Frequency, Low Recency
  { id: 'User-B1', recency: 4, frequency: 4.5, monetary: 220, segment: 'Potential Loyalist' },
  { id: 'User-B2', recency: 6, frequency: 5.2, monetary: 250, segment: 'Potential Loyalist' },
  { id: 'User-B3', recency: 3, frequency: 3.8, monetary: 190, segment: 'Potential Loyalist' },
  { id: 'User-B4', recency: 8, frequency: 4.9, monetary: 210, segment: 'Potential Loyalist' },
  { id: 'User-B5', recency: 5, frequency: 3.5, monetary: 180, segment: 'Potential Loyalist' },
  { id: 'User-B6', recency: 2, frequency: 4.1, monetary: 200, segment: 'Potential Loyalist' },

  // At Risk: High/Med Frequency, Med Recency (Drifting away)
  { id: 'User-C1', recency: 15, frequency: 6.5, monetary: 310, segment: 'At Risk' },
  { id: 'User-C2', recency: 18, frequency: 5.8, monetary: 290, segment: 'At Risk' },
  { id: 'User-C3', recency: 14, frequency: 7.2, monetary: 350, segment: 'At Risk' },
  { id: 'User-C4', recency: 21, frequency: 4.5, monetary: 240, segment: 'At Risk' },
  { id: 'User-C5', recency: 16, frequency: 5.1, monetary: 270, segment: 'At Risk' },
  
  // Hibernating: Low Frequency, High Recency
  { id: 'User-D1', recency: 35, frequency: 1.2, monetary: 80, segment: 'Hibernating' },
  { id: 'User-D2', recency: 42, frequency: 0.8, monetary: 60, segment: 'Hibernating' },
  { id: 'User-D3', recency: 28, frequency: 1.5, monetary: 95, segment: 'Hibernating' },
  { id: 'User-D4', recency: 50, frequency: 0.5, monetary: 40, segment: 'Hibernating' },
  { id: 'User-D5', recency: 32, frequency: 1.8, monetary: 110, segment: 'Hibernating' },
  { id: 'User-D6', recency: 45, frequency: 1.0, monetary: 75, segment: 'Hibernating' },
];

export const PPT_SLIDES = [
  {
    title: '핵심 인사이트 (Key Insights)',
    subtitle: 'RFM 모델 기반 시장 지배력 재해석',
    type: 'text',
    bullets: [
      '경쟁사 대비 CLV(고객 생애 가치) +47% 상회 ($280.5)',
      '리텐션 효율(ROI) 3.2배: 시리즈 시청자의 유지 비용 최적화',
      '임계 이탈점(Cliff): 14일 비활동 시 복귀 불가 확률 급증',
      '핵심 과제: "결정 피로" 감소를 통한 탐색 시간 10초 단축'
    ]
  },
  {
    title: '시장 성장성 분석',
    subtitle: '성장 효율성 및 시장 점유율 (Growth Efficiency & Market Share)',
    type: 'chart',
    chartId: 'market',
    bullets: [
      '2015-2025 연평균 성장률(CAGR) 7.17% (경쟁사 0.30% 대비 압도적)',
      '매출액 대비 콘텐츠 비용 45%로 최적화 (규모의 경제 달성)',
      'CAC(고객 획득 비용) $45 (Disney $72 대비 효율적)',
      '상위 3개 플랫폼이 전체 시청 시간의 85% 점유'
    ]
  },
  {
    title: '콘텐츠 전략 포트폴리오',
    subtitle: '다양성 해자 및 리텐션 (Diversity Moat & Retention)',
    type: 'chart',
    chartId: 'content',
    bullets: [
      '다큐멘터리/리얼리티: 낮은 제작비, 높은 이탈 방어율 (ROI High)',
      'K-콘텐츠: 글로벌 확장성 및 신규 유입 견인 (Retention +18%)',
      '영화(Blockbuster): 신규 유입(Acquisition)에는 유리하나 유지력 낮음',
      '전략: 로컬 콘텐츠의 지속적 수급을 통한 "구독 방어선" 구축'
    ]
  },
  {
    title: '이탈 리스크 관리',
    subtitle: '14일의 절벽 분석 (The 14-Day Cliff Analysis)',
    type: 'chart',
    chartId: 'churn',
    bullets: [
      '14일 절벽: Recency 14일 초과 시 재접속 확률 40% 미만 급락',
      '마케팅 골든타임: 비활동 7일~10일 차 (이탈 후가 아님)',
      '이탈 주원인: 시리즈 완주 후 우울감(45%), 탐색 실패(30%)',
      '대응: 10일 차에 "시리즈 하이라이트" 푸시로 비활동 리셋'
    ]
  },
  {
    title: '전략적 제안 (Strategic Intervention)',
    subtitle: 'LTV 극대화 및 이탈 감소 (LTV Maximization & Churn Reduction)',
    type: 'text',
    bullets: [
      '절벽 방어: 10일 비활동 유저 대상 하이라이트 릴 푸시 (이탈률 -20%)',
      '브릿지 전략: 영화 크레딧 직후 유사 시리즈 1화 자동 재생',
      '루틴 형성: "K-콘텐츠 목요일" 등 요일별 공개로 습관 형성',
      'RFM 세그먼트별 차별화된 타겟팅으로 마케팅 예산 효율화'
    ]
  }
];

// --- RECOMMENDATION ENGINE MOCK DATA ---

export const CONTENT_LIBRARY: ContentItem[] = [
  { id: 'c1', title: '오징어 게임', genre: 'K-드라마', tags: ['서바이벌', '스릴러', '사회'], imageUrl: '🟥' },
  { id: 'c2', title: '기묘한 이야기', genre: 'SF', tags: ['레트로', '미스터리', '우정'], imageUrl: '🚲' },
  { id: 'c3', title: '더 글로리', genre: 'K-드라마', tags: ['복수', '스릴러', '다크'], imageUrl: '🔥' },
  { id: 'c4', title: '블랙 미러', genre: 'SF', tags: ['디스토피아', '테크', '옴니버스'], imageUrl: '📱' },
  { id: 'c5', title: '브리저튼', genre: '로맨스', tags: ['시대극', '드라마', '사랑'], imageUrl: '👑' },
  { id: 'c6', title: 'F1: 본능의 질주', genre: '다큐멘터리', tags: ['스포츠', '리얼리티', '스피드'], imageUrl: '🏎️' },
  { id: 'c7', title: '피지컬: 100', genre: '리얼리티', tags: ['경쟁', '피트니스', '서바이벌'], imageUrl: '💪' },
  { id: 'c8', title: '인셉션', genre: 'SF', tags: ['심리', '액션', '꿈'], imageUrl: '🌀' },
  { id: 'c9', title: '킹덤', genre: 'K-드라마', tags: ['좀비', '사극', '호러'], imageUrl: '🧟' },
  { id: 'c10', title: '우리의 지구', genre: '다큐멘터리', tags: ['자연', '동물', '힐링'], imageUrl: '🌍' },
  { id: 'c11', title: '종이의 집', genre: '액션', tags: ['범죄', '스릴러', '스페인'], imageUrl: '💰' },
  { id: 'c12', title: '웬즈데이', genre: '판타지', tags: ['하이틴', '미스터리', '다크'], imageUrl: '🕷️' },
];

export const MOCK_USER_PROFILES: UserProfile[] = [
  {
    id: 'u1',
    name: 'K-드라마 매니아',
    avatar: '👩‍🦰',
    history: ['c1', 'c9'], // Watched Squid Game, Kingdom
    preferredGenres: ['K-드라마', '스릴러']
  },
  {
    id: 'u2',
    name: 'SF 탐험가',
    avatar: '👨‍🚀',
    history: ['c2', 'c8'], // Watched Stranger Things, Inception
    preferredGenres: ['SF', '미스터리']
  },
  {
    id: 'u3',
    name: '다큐 & 리얼리티',
    avatar: '📹',
    history: ['c6', 'c10'], // Watched F1, Our Planet
    preferredGenres: ['다큐멘터리', '리얼리티']
  }
];

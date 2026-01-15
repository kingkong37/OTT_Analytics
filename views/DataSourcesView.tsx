import React from 'react';
import { ExternalLink, Database, BarChart, TrendingUp, Users } from 'lucide-react';

interface DataSource {
  category: string;
  title: string;
  description: string;
  url: string;
  icon: React.ElementType;
}

const sources: DataSource[] = [
  {
    category: "콘텐츠 데이터",
    title: "Netflix Movies and TV Shows",
    description: "넷플릭스에 등록된 영화 및 TV 쇼 목록 데이터 (Kaggle)",
    url: "https://www.kaggle.com/datasets/shivamb/netflix-shows/data",
    icon: Database
  },
  {
    category: "콘텐츠 데이터",
    title: "Amazon/Disney/Hulu Datasets",
    description: "경쟁 OTT 플랫폼(Amazon Prime, Disney+, Hulu) 콘텐츠 데이터셋 모음",
    url: "https://www.kaggle.com/datasets/shivamb/disney-movies-and-tv-shows",
    icon: Database
  },
  {
    category: "사용자 행동",
    title: "Netflix User Behavior 2025",
    description: "2025년 기준 넷플릭스 사용자 행동 데이터 (210k 레코드, 검색 로그 포함)",
    url: "https://www.kaggle.com/datasets/sayeeduddin/netflix-2025user-behavior-dataset-210k-records",
    icon: Users
  },
  {
    category: "이탈 분석",
    title: "Netflix Customer Churn",
    description: "구독 해지 및 고객 이탈률 분석을 위한 데이터셋",
    url: "https://www.kaggle.com/datasets/abdulwadood11220/netflix-customer-churn-dataset/data",
    icon: Users
  },
  {
    category: "재무 및 주가",
    title: "Netflix vs. Disney Stock",
    description: "1999년부터 2024년까지의 넷플릭스 대 디즈니 주가 비교 데이터",
    url: "https://www.kaggle.com/datasets/prathamjyotsingh/netflix-vs-disney",
    icon: TrendingUp
  },
  {
    category: "재무 및 주가",
    title: "OTT Platform Revenue & Subs",
    description: "주요 OTT 플랫폼의 수익 및 구독자 수 추이 데이터",
    url: "https://www.kaggle.com/datasets/mauryansshivam/netflix-ott-revenue-and-subscribers",
    icon: TrendingUp
  },
  {
    category: "대시보드 레퍼런스",
    title: "Tableau Dashboard (Natan Benatti)",
    description: "넷플릭스 콘텐츠 및 장르 분석 시각화 대시보드 참고자료",
    url: "https://public.tableau.com/app/profile/natan.benatti/viz/Painel_Netflix/Netflix",
    icon: BarChart
  },
  {
    category: "데이터 정제",
    title: "Dataset Cleaning Dashboard",
    description: "넷플릭스 데이터셋 전처리 및 정제 과정 노트북 (Kaggle Code)",
    url: "https://www.kaggle.com/code/zhukovoleksiy/netflix-dataset-cleaning-dashboard/notebook",
    icon: Database
  }
];

const DataSourcesView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">데이터 출처 및 레퍼런스</h2>
        <p className="text-gray-400">
          본 분석 대시보드는 아래의 공개 데이터셋과 레퍼런스를 기반으로 구축되었습니다.
          <br />
          각 카드를 클릭하면 원본 데이터 소스로 이동합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {sources.map((source, index) => {
          const Icon = source.icon;
          return (
            <a
              key={index}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 hover:border-red-600 group transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-800 rounded-lg text-gray-300 group-hover:text-red-500 transition-colors">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-bold text-red-500 uppercase tracking-widest">{source.category}</span>
                  </div>
                  <ExternalLink size={16} className="text-gray-600 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-100 transition-colors">
                  {source.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {source.description}
                </p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-800 flex items-center text-xs text-gray-500">
                <span className="truncate">{source.url}</span>
              </div>
            </a>
          );
        })}
      </div>
      
      <div className="mt-8 p-6 bg-gray-900/50 rounded-xl border border-gray-800 text-center">
         <p className="text-gray-500 text-sm">
           ※ 본 프로젝트는 Kaggle의 오픈 데이터셋을 활용한 포트폴리오 프로젝트입니다. 실제 기업 데이터와는 차이가 있을 수 있습니다.
         </p>
      </div>
    </div>
  );
};

export default DataSourcesView;
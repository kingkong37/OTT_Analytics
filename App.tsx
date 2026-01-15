import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import { AnalysisPhase } from './types';
import ExecutiveView from './views/ExecutiveView';
import StrategyView from './views/StrategyView';
import CompetitorView from './views/CompetitorView';
import PythonCodeView from './views/PythonCodeView';
import DataSourcesView from './views/DataSourcesView';
import MarketChart from './components/charts/MarketChart';
import ContentRadar from './components/charts/ContentRadar';
import ChurnChart from './components/charts/ChurnChart';
import RFMScatterChart from './components/charts/RFMScatterChart';

const App: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState<AnalysisPhase>(AnalysisPhase.EXECUTIVE);

  const renderContent = () => {
    switch (currentPhase) {
      case AnalysisPhase.EXECUTIVE:
        return <ExecutiveView />;
      case AnalysisPhase.MARKET:
        return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-3xl font-bold text-white">시장 분석: 성장 효율성 (Growth Efficiency)</h2>
             <p className="text-gray-400">단순 시장 점유율을 넘어, 투자 대비 성장 효율성(ROI) 분석.</p>
             <MarketChart />
             
             <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 mt-6">
                <h3 className="text-lg font-bold text-red-500 mb-4">[Data Deep Dive] 성장과 마진의 상관관계</h3>
                <div className="grid grid-cols-2 gap-8">
                   <div>
                      <p className="text-sm text-gray-400 mb-1">매출액 대비 콘텐츠 비용</p>
                      <p className="text-2xl font-bold text-white">45% <span className="text-sm font-normal text-green-500">↓ (최적화됨)</span></p>
                      <p className="text-xs text-gray-500 mt-2">경쟁사 평균 65% 상회. 넷플릭스는 규모의 경제 도달.</p>
                   </div>
                   <div>
                      <p className="text-sm text-gray-400 mb-1">가입자당 획득 비용 (CAC)</p>
                      <p className="text-2xl font-bold text-white">$45 <span className="text-sm font-normal text-yellow-500">vs Disney $72</span></p>
                      <p className="text-xs text-gray-500 mt-2">오가닉 유입 및 낮은 이탈률로 마케팅 비용 절감 효과.</p>
                   </div>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4 mt-4">
               <div className="bg-[#1f1f1f] p-6 rounded-lg">
                 <h4 className="text-white font-bold mb-2">일관성 프리미엄 (Consistency Premium)</h4>
                 <p className="text-sm text-gray-400">데이터 분석 결과, '월간 활성 일수(Active Days)'의 표준편차가 낮을수록(꾸준할수록) LTV가 기하급수적으로 상승합니다.</p>
               </div>
               <div className="bg-[#1f1f1f] p-6 rounded-lg">
                 <h4 className="text-white font-bold mb-2">승자 독식 구조</h4>
                 <p className="text-sm text-gray-400">상위 3개 플랫폼이 전체 시청 시간의 85%를 점유하며, 넷플릭스는 그중 60%를 차지하는 '기본 유틸리티'로 자리 잡았습니다.</p>
               </div>
             </div>
          </div>
        );
      case AnalysisPhase.CONTENT:
        return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-3xl font-bold text-white">콘텐츠 전략: 포트폴리오 최적화</h2>
             <p className="text-gray-400">장르별 '다양성 해자(Variety Moat)'가 리텐션에 미치는 영향 분석.</p>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ContentRadar />
                <div className="flex flex-col gap-4">
                   <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800 flex-1">
                      <h3 className="text-xl font-bold text-white mb-4">[Data Deep Dive] 장르별 리텐션 기여도</h3>
                      <ul className="space-y-4">
                        <li className="flex items-start justify-between border-b border-gray-800 pb-2">
                          <div>
                             <span className="block text-red-500 font-bold text-sm">다큐멘터리 & 리얼리티</span>
                             <span className="text-gray-400 text-xs">제작비 저렴, 에피소드 많음</span>
                          </div>
                          <div className="text-right">
                             <span className="block text-white font-bold">ROI: High</span>
                             <span className="text-green-500 text-xs">이탈 방어율 1위</span>
                          </div>
                        </li>
                        <li className="flex items-start justify-between border-b border-gray-800 pb-2">
                          <div>
                             <span className="block text-blue-500 font-bold text-sm">로컬 (K-콘텐츠)</span>
                             <span className="text-gray-400 text-xs">글로벌 확장성 높음</span>
                          </div>
                          <div className="text-right">
                             <span className="block text-white font-bold">Retention +18%</span>
                             <span className="text-green-500 text-xs">신규 유입 및 유지 견인</span>
                          </div>
                        </li>
                        <li className="flex items-start justify-between">
                          <div>
                             <span className="block text-gray-500 font-bold text-sm">영화 (Blockbuster)</span>
                             <span className="text-gray-400 text-xs">제작비 매우 높음, 단발성</span>
                          </div>
                          <div className="text-right">
                             <span className="block text-white font-bold">Retention: Low</span>
                             <span className="text-red-500 text-xs">단건 시청 후 이탈 잦음</span>
                          </div>
                        </li>
                      </ul>
                   </div>
                </div>
             </div>
             
             <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 mt-2">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <span className="bg-red-600 w-2 h-6 mr-3 rounded-sm"></span>
                    [Case Study] K-콘텐츠의 글로벌 파급력 (Global Impact of K-Content)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-black/40 p-5 rounded-lg border border-gray-700">
                        <h4 className="text-red-400 font-bold text-sm mb-1">🚀 "오징어 게임(Squid Game)" 효과</h4>
                        <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Acquisition Driver (신규 유입)</p>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
                                <span>런칭 첫 달 신규 가입자 <strong>+4.4M</strong> 폭증</span>
                            </li>
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
                                <span>장기 비활동 유저(Dormant) 복귀율 <strong>+23%</strong> 상승</span>
                            </li>
                             <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
                                <span>94개국 1위 달성, 글로벌 MAU <strong>+12%</strong> 견인</span>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-black/40 p-5 rounded-lg border border-gray-700">
                         <h4 className="text-blue-400 font-bold text-sm mb-1">⚓ "더 글로리(The Glory)" 락인 효과</h4>
                         <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Retention Anchor (유지 방어)</p>
                         <ul className="space-y-2 text-sm text-gray-300">
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                                <span>공개 주간 평균 접속 빈도(Frequency) <strong>3.5회 → 5.1회</strong> 급증</span>
                            </li>
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                                <span>K-콘텐츠 시청 유저의 익월 구독 갱신율 <strong>92%</strong> (Avg 85%)</span>
                            </li>
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                                <span>타 장르(미국/유럽 드라마)로의 시청 전이율 <strong>40%</strong></span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700 text-xs text-gray-400 flex items-center justify-between">
                    <p><strong>Insight:</strong> K-콘텐츠는 단순한 '틈새 장르'가 아니라, 글로벌 플랫폼의 <strong>'구독 방어선(Churn Defense Line)'</strong> 역할을 수행합니다.</p>
                    <span className="text-gray-600">Source: Netflix User Behavior Dataset (2025)</span>
                </div>
              </div>

             <div className="bg-gray-800/30 p-4 rounded-lg">
                <p className="text-sm text-gray-300">
                   <strong>💡 결론:</strong> 영화는 유저를 데려오지만(Acquisition), 시리즈(특히 K-드라마)는 유저를 붙잡아둡니다(Retention). 포트폴리오 최적화의 핵심은 로컬 콘텐츠의 지속적인 수급입니다.
                </p>
             </div>
          </div>
        );
      case AnalysisPhase.BEHAVIOR:
        return (
           <div className="space-y-6 animate-fade-in">
             <h2 className="text-3xl font-bold text-white">사용자 행동 분석 (RFM & Binge)</h2>
             <p className="text-gray-400">데이터로 증명된 "빈지 엔진(Binge Engine)"의 락인 효과.</p>
             <div className="bg-[#1f1f1f] p-8 rounded-xl border border-gray-800">
               <div className="flex justify-between items-end mb-8">
                 <div>
                   <h3 className="text-2xl font-bold text-white">75%</h3>
                   <p className="text-gray-500">활성 사용자의 75%가 "몰아보기(Binge)" 패턴 보임</p>
                 </div>
                 <div className="text-right">
                   <h3 className="text-2xl font-bold text-white">3.2배</h3>
                   <p className="text-gray-500">빈지 유저의 LTV(생애가치)가 일반 유저 대비 높음</p>
                 </div>
               </div>
               <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden">
                 <div className="bg-red-600 h-full" style={{ width: '75%' }}></div>
               </div>
               
               <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-800">
                  <div className="text-center">
                     <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Avg. Frequency</p>
                     <p className="text-white font-bold text-lg">주 4.2회</p>
                     <p className="text-xs text-green-500">충성 유저 기준</p>
                  </div>
                  <div className="text-center">
                     <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Session Duration</p>
                     <p className="text-white font-bold text-lg">92분</p>
                     <p className="text-xs text-green-500">평균 세션</p>
                  </div>
                  <div className="text-center">
                     <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Completion Rate</p>
                     <p className="text-white font-bold text-lg">88%</p>
                     <p className="text-xs text-green-500">시리즈 완주율</p>
                  </div>
               </div>
             </div>

             <RFMScatterChart />
             
             <div className="bg-blue-900/20 p-6 rounded-lg border border-blue-900/50">
               <h4 className="text-blue-400 font-bold mb-2">🔎 행동 경제학적 분석</h4>
               <p className="text-gray-300 text-sm">
                 '다음 화 자동 재생' 기능은 사용자의 <strong>Default Bias(기본값 편향)</strong>를 자극하여 시청 시간을 평균 30% 연장시킵니다. 
                 또한, 시리즈의 Cliffhanger(절단신공) 엔딩은 <strong>Zeigarnik Effect(미완성 효과)</strong>를 유발하여 다음 접속(Frequency)을 강제합니다.
               </p>
             </div>
           </div>
        );
      case AnalysisPhase.CHURN:
         return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-3xl font-bold text-white">이탈 분석: 14일의 임계점</h2>
             <p className="text-gray-400">구독 취소를 유발하는 "RFM Recency 위험 구간" 정밀 분석.</p>
             <ChurnChart />
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-red-900/20 border border-red-900/50 p-6 rounded-lg">
                  <h3 className="text-red-500 font-bold mb-2">[위험] 14일의 절벽 (The 14-Day Cliff)</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    데이터상 <strong>Recency(최신 접속일)</strong>가 14일을 초과하는 순간, 재접속 확률(Return Probability)은 40% 미만으로 급락합니다. 이는 습관이 깨지는 '임계점'입니다.
                  </p>
                  <div className="text-xs bg-black/30 p-2 rounded text-gray-400">
                    📉 <strong>Insight:</strong> 마케팅 골든타임은 이탈 후가 아닌, 비활동 <strong>7일~10일</strong> 차입니다.
                  </div>
                </div>
                
                <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800">
                   <h3 className="text-white font-bold mb-4">이탈 유발 요인 (Churn Drivers)</h3>
                   <ul className="space-y-3">
                      <li className="flex justify-between text-sm">
                         <span className="text-gray-400">시리즈 완주 후 우울감 (Post-Series Depression)</span>
                         <span className="text-red-500 font-bold">45%</span>
                      </li>
                      <li className="flex justify-between text-sm">
                         <span className="text-gray-400">볼만한 콘텐츠 탐색 실패 (Discovery Fail)</span>
                         <span className="text-red-500 font-bold">30%</span>
                      </li>
                      <li className="flex justify-between text-sm">
                         <span className="text-gray-400">가격 부담 및 타사 이동</span>
                         <span className="text-red-500 font-bold">25%</span>
                      </li>
                   </ul>
                </div>
             </div>

             <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 mt-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <span className="bg-purple-600 w-2 h-6 mr-3 rounded-sm"></span>
                    이탈 예측 모델 (Churn Prediction Model)
                </h3>
                <p className="text-sm text-gray-400 mb-6">머신러닝 모델이 감지하는 이탈 전조 증상(Feature Importance)입니다.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-black/40 p-4 rounded-lg border border-purple-900/30">
                       <h4 className="text-purple-400 font-bold text-sm mb-2">1. 마지막 시청 경과 시간</h4>
                       <p className="text-gray-400 text-xs leading-relaxed">
                          <strong>Recency</strong> 변수. 가장 강력한 예측 인자. 
                          로그인 후 썸네일만 보고 재생하지 않는 행위(Browse-only)가 빈번해지면 위험도가 상승합니다.
                       </p>
                       <div className="mt-3 pt-3 border-t border-gray-800 text-right text-xs font-mono text-purple-500">예측 중요도: 0.42</div>
                    </div>
                    <div className="bg-black/40 p-4 rounded-lg border border-purple-900/30">
                       <h4 className="text-purple-400 font-bold text-sm mb-2">2. 단발성 시청 횟수</h4>
                       <p className="text-gray-400 text-xs leading-relaxed">
                          단발성 시청 횟수. 영화나 단편만 시청하고 연속 시청(Binge)으로 이어지지 않는 패턴은 
                          <strong>습관 형성 실패</strong>를 의미합니다.
                       </p>
                       <div className="mt-3 pt-3 border-t border-gray-800 text-right text-xs font-mono text-purple-500">예측 중요도: 0.35</div>
                    </div>
                    <div className="bg-black/40 p-4 rounded-lg border border-purple-900/30">
                       <h4 className="text-purple-400 font-bold text-sm mb-2">3. 장르 편향성</h4>
                       <p className="text-gray-400 text-xs leading-relaxed">
                          특정 장르(예: 애니메이션) 편식 성향. 해당 장르 신작 공급이 늦어지면 즉시 이탈합니다. 
                          <strong>다양성 점수(Variety Score)</strong>가 낮을수록 위험합니다.
                       </p>
                       <div className="mt-3 pt-3 border-t border-gray-800 text-right text-xs font-mono text-purple-500">예측 중요도: 0.23</div>
                    </div>
                </div>
             </div>
          </div>
         );
      case AnalysisPhase.STRATEGY:
        return <StrategyView />;
      case AnalysisPhase.COMPETITOR:
        return <CompetitorView />;
      case AnalysisPhase.PYTHON_EXPORT:
        return <PythonCodeView />;
      case AnalysisPhase.DATA_SOURCES:
        return <DataSourcesView />;
      default:
        return <div className="text-white">단계를 선택해주세요</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#141414] text-white font-sans selection:bg-red-600 selection:text-white">
      <Sidebar currentPhase={currentPhase} onPhaseChange={setCurrentPhase} />
      <main className="ml-64 flex-1 p-8 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
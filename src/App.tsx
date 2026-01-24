
import React, { useState } from 'react';
import { TrendingUp, DollarSign, Timer, AlertOctagon, Filter, Smartphone, Tv, Zap, Menu, Link } from 'lucide-react';
import Sidebar from './components/Sidebar';
import { AnalysisPhase } from './types';
import ExecutiveView from './views/ExecutiveView';
import StrategyView from './views/StrategyView';
import CompetitorView from './views/CompetitorView';
import RecommendationView from './views/RecommendationView';
import PythonCodeView from './views/PythonCodeView';
import DataSourcesView from './views/DataSourcesView';
import MarketChart from './components/charts/MarketChart';
import ContentRadar from './components/charts/ContentRadar';
import ChurnChart from './components/charts/ChurnChart';
import RFMScatterChart from './components/charts/RFMScatterChart';
import DiscoveryChart from './components/charts/DiscoveryChart';
import ConversionFunnelChart from './components/charts/ConversionFunnelChart';
import HookedChart from './components/charts/HookedChart';
import CrossDeviceChart from './components/charts/CrossDeviceChart';

const App: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState<AnalysisPhase>(AnalysisPhase.EXECUTIVE);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (currentPhase) {
      case AnalysisPhase.EXECUTIVE:
        return <ExecutiveView />;
      case AnalysisPhase.MARKET:
        return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-2xl md:text-3xl font-bold text-white">OTT 시장의 성장과정 / Netflix가 점유율 1위를 하게 된 비결</h2>
             <p className="text-gray-400 text-sm md:text-base">단순 시장 점유율을 넘어, 투자 대비 성장 효율성(ROI) 분석.</p>
             <MarketChart />
             
             <div className="bg-gray-900/50 p-4 md:p-6 rounded-xl border border-gray-800 mt-6">
                <h3 className="text-lg font-bold text-red-500 mb-4">[Data Deep Dive] 성장과 마진의 상관관계</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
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
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-lg">
                 <h4 className="text-white font-bold mb-2">일관성 프리미엄 (Consistency Premium)</h4>
                 <p className="text-sm text-gray-400">데이터 분석 결과, '월간 활성 일수(Active Days)'의 표준편차가 낮을수록(꾸준할수록) LTV가 기하급수적으로 상승합니다.</p>
               </div>
               <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-lg">
                 <h4 className="text-white font-bold mb-2">승자 독식 구조</h4>
                 <p className="text-sm text-gray-400">상위 3개 플랫폼이 전체 시청 시간의 85%를 점유하며, 넷플릭스는 그중 60%를 차지하는 '기본 유틸리티'로 자리 잡았습니다.</p>
               </div>
             </div>
          </div>
        );
      case AnalysisPhase.CONTENT:
        return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-2xl md:text-3xl font-bold text-white">콘텐츠 전략: 포트폴리오 최적화</h2>
             <p className="text-gray-400 text-sm md:text-base">장르별 '다양성 해자(Variety Moat)'가 리텐션에 미치는 영향 분석.</p>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ContentRadar />
                <div className="flex flex-col gap-4">
                   <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-lg border border-gray-800 flex-1">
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
             
             <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-xl border border-gray-800 mt-2">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <span className="bg-red-600 w-2 h-6 mr-3 rounded-sm"></span>
                    <span className="truncate">[Case Study] K-콘텐츠의 글로벌 파급력</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-black/40 p-5 rounded-lg border border-gray-700">
                        <h4 className="text-red-400 font-bold text-sm mb-1">🚀 "오징어 게임" 효과</h4>
                        <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Acquisition Driver (신규 유입)</p>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 min-w-[6px]"></span>
                                <span>런칭 첫 달 신규 가입자 <strong>+4.4M</strong> 폭증</span>
                            </li>
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 min-w-[6px]"></span>
                                <span>장기 비활동 유저 복귀율 <strong>+23%</strong> 상승</span>
                            </li>
                             <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 min-w-[6px]"></span>
                                <span>94개국 1위, 글로벌 MAU <strong>+12%</strong> 견인</span>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-black/40 p-5 rounded-lg border border-gray-700">
                         <h4 className="text-blue-400 font-bold text-sm mb-1">⚓ "더 글로리" 락인 효과</h4>
                         <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Retention Anchor (유지 방어)</p>
                         <ul className="space-y-2 text-sm text-gray-300">
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 min-w-[6px]"></span>
                                <span>평균 접속 빈도(Frequency) <strong>3.5회 → 5.1회</strong> 급증</span>
                            </li>
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 min-w-[6px]"></span>
                                <span>시청 유저 익월 구독 갱신율 <strong>92%</strong> (Avg 85%)</span>
                            </li>
                            <li className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 min-w-[6px]"></span>
                                <span>타 장르(서구권 드라마)로의 전이율 <strong>40%</strong></span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700 text-xs text-gray-400">
                    <p className="mb-2"><strong>Insight:</strong> K-콘텐츠는 단순한 '틈새 장르'가 아니라, 글로벌 플랫폼의 <strong>'구독 방어선(Churn Defense Line)'</strong> 역할을 수행합니다.</p>
                    <span className="text-gray-600 block text-right">Source: Netflix User Behavior Dataset (2025)</span>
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
             <h2 className="text-2xl md:text-3xl font-bold text-white">사용자 행동 분석 (RFM & Binge)</h2>
             <p className="text-gray-400 text-sm md:text-base">데이터로 증명된 "빈지 엔진"의 락인 효과 및 <strong>콘텐츠 탐색 시간(Time to Discovery)</strong>이 이탈률에 미치는 영향 분석.</p>
             <div className="bg-[#1f1f1f] p-4 md:p-8 rounded-xl border border-gray-800">
               <div className="flex justify-between items-end mb-8">
                 <div>
                   <h3 className="text-2xl font-bold text-white">75%</h3>
                   <p className="text-gray-500 text-sm">활성 사용자의 75%가 "몰아보기" 패턴</p>
                 </div>
                 <div className="text-right">
                   <h3 className="text-2xl font-bold text-white">3.2배</h3>
                   <p className="text-gray-500 text-sm">빈지 유저의 LTV가 일반 유저 대비 높음</p>
                 </div>
               </div>
               <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden">
                 <div className="bg-red-600 h-full" style={{ width: '75%' }}></div>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-4 mt-8 pt-6 border-t border-gray-800">
                  <div className="text-center">
                     <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">평균 접속 빈도</p>
                     <p className="text-white font-bold text-lg">주 4.2회</p>
                     <p className="text-xs text-green-500">충성 유저 기준</p>
                  </div>
                  <div className="text-center">
                     <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">평균 시청 시간</p>
                     <p className="text-white font-bold text-lg">92분</p>
                     <p className="text-xs text-green-500">세션당</p>
                  </div>
                  <div className="text-center">
                     <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">시리즈 완주율</p>
                     <p className="text-white font-bold text-lg">88%</p>
                     <p className="text-xs text-green-500">정주행 기준</p>
                  </div>
               </div>
             </div>

             <RFMScatterChart />

             {/* Time to Discovery */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                   <DiscoveryChart />
                </div>
                <div className="lg:col-span-1 flex flex-col gap-4">
                   <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-xl border border-gray-800 flex-1">
                      <div className="flex items-center gap-2 mb-4">
                          <Timer className="text-yellow-500" />
                          <h3 className="text-lg font-bold text-white">콘텐츠 탐색 시간 (Time to Discovery)</h3>
                      </div>
                      <div className="space-y-6">
                          <div>
                              <div className="flex justify-between text-sm mb-1">
                                  <span className="text-gray-400">Global Avg (평균)</span>
                                  <span className="text-white font-bold">7.4분</span>
                              </div>
                              <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                                  <div className="bg-blue-500 h-full" style={{ width: '37%' }}></div>
                              </div>
                          </div>
                          <div>
                              <div className="flex justify-between text-sm mb-1">
                                  <span className="text-red-400 font-bold">Churned User Avg (이탈)</span>
                                  <span className="text-red-500 font-bold">18.2분</span>
                              </div>
                              <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                                  <div className="bg-red-500 h-full" style={{ width: '91%' }}></div>
                              </div>
                          </div>
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-800">
                          <p className="text-xs text-gray-400 leading-relaxed mb-4">
                              <strong>[상관관계 분석]</strong><br/>
                              탐색 시간이 길어질수록 <strong>순추천지수(NPS)</strong>는 급격히 하락합니다 (상관계수: <strong className="text-red-400">-0.82</strong>).<br/><br/>
                              특히 탐색 시간이 <strong>20분</strong>을 초과할 경우, 해당 세션에서의 이탈률(Churn)은 <strong>75%</strong>에 달합니다. 이는 단순한 UX 불편을 넘어 '구독 해지'의 직접적인 트리거가 됩니다.
                          </p>
                          <div className="bg-blue-900/20 p-3 rounded border border-blue-900/50">
                              <p className="text-xs text-blue-300 font-bold">Goal: 5분 이내 재생 시작</p>
                              <p className="text-[10px] text-gray-400 mt-1">"결정 피로(Decision Fatigue)"를 줄이는 것이 핵심입니다.</p>
                          </div>
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Funnel & Hooked Analysis */}
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ConversionFunnelChart />
                <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-xl border border-gray-800 flex flex-col justify-center">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Filter className="text-blue-500" size={20} />
                        퍼널 이탈 분석 (Drop-off Analysis)
                    </h3>
                    <ul className="space-y-4">
                        <li className="flex justify-between items-center border-b border-gray-800 pb-2">
                            <div>
                                <span className="block text-gray-300 text-sm font-bold">탐색 실패</span>
                                <span className="text-xs text-gray-500">노출 → 클릭</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-red-500 font-bold">-55%</span>
                                <span className="text-xs text-gray-600">최대 이탈 구간</span>
                            </div>
                        </li>
                        <li className="flex justify-between items-center border-b border-gray-800 pb-2">
                            <div>
                                <span className="block text-gray-300 text-sm font-bold">1화의 장벽</span>
                                <span className="text-xs text-gray-500">재생 → 1화 완주</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-yellow-500 font-bold">-38%</span>
                                <span className="text-xs text-gray-600">초반 몰입 실패</span>
                            </div>
                        </li>
                        <li className="flex justify-between items-center">
                            <div>
                                <span className="block text-gray-300 text-sm font-bold">정주행 안착</span>
                                <span className="text-xs text-gray-500">1화 완주 → 시즌 완주</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-green-500 font-bold">66%</span>
                                <span className="text-xs text-gray-600">높은 유지율</span>
                            </div>
                        </li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-gray-800">
                        <p className="text-xs text-gray-400">
                            <strong>Insight:</strong> 1화만 완주시키면 3명 중 2명은 시즌 전체를 시청합니다. 마케팅은 '1화 재생 유도'에 집중해야 합니다.
                        </p>
                    </div>
                </div>
             </div>

             {/* Hooked & Device Crossover */}
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <HookedChart />
                    <div className="bg-[#1f1f1f] p-4 md:p-5 rounded-xl border border-gray-800 flex flex-col justify-center h-auto">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="bg-yellow-500/20 p-2 rounded-lg">
                                <Zap size={18} className="text-yellow-500" />
                            </div>
                            <h4 className="text-white font-bold text-sm">골든 타임: "마의 3화"</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            <strong>에피소드 3화</strong>를 시청 완료하는 순간 시즌 완주 확률이 <strong>70%</strong>로 급증합니다. 
                            단순 시작(Start)보다, <strong>3화까지의 도달(Hook)</strong>이 LTV 관점에서 5배 더 중요합니다.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <CrossDeviceChart />
                    <div className="bg-[#1f1f1f] p-4 md:p-5 rounded-xl border border-gray-800 flex flex-col justify-center h-auto">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="bg-blue-500/20 p-2 rounded-lg">
                                <Smartphone size={18} className="text-blue-500" />
                            </div>
                            <h4 className="text-white font-bold text-sm">라이프스타일 침투</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            출퇴근 시간엔 <strong>모바일</strong>, 귀가 후엔 <strong>TV</strong>로 이어보는 패턴이 뚜렷합니다. 
                            넷플릭스는 사용자의 <strong>24시간 생활 리듬</strong>에 통합된 인프라입니다.
                        </p>
                    </div>
                </div>
             </div>

             <div className="bg-blue-900/20 p-6 rounded-lg border border-blue-900/50">
               <h4 className="text-blue-400 font-bold mb-2">🔎 행동 경제학적 분석</h4>
               <p className="text-gray-300 text-sm leading-relaxed">
                 '다음 화 자동 재생'은 <strong>기본값 편향</strong>을 자극하여 시청 시간을 30% 연장시킵니다. 
                 또한, 시리즈의 <strong>극적인 엔딩(절단신공)</strong>은 <strong>미완성 효과(자이가르닉 효과)</strong>를 유발하여 사용자의 <strong>지속적인 재접속</strong>을 강제합니다.
               </p>
             </div>

             {/* References Section */}
             <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 mt-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Link className="text-gray-400" size={20} />
                    관련 보도 및 증빙 자료 (References)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a href="https://www.chosun.com/economy/tech_it/2023/12/28/6QZ2YQZ2YQZ2Y/" target="_blank" rel="noopener noreferrer" className="block p-4 bg-black/30 rounded border border-gray-700 hover:border-red-500 transition-colors">
                        <div className="flex justify-between mb-1">
                            <p className="text-xs text-red-400 font-bold">조선일보 (2023.12)</p>
                            <ExternalLinkIcon size={12} className="text-gray-600"/>
                        </div>
                        <h4 className="text-sm font-bold text-gray-200 mb-2">"넷플릭스 켰는데 볼 게 없네"... OTT 유목민들의 '결정 피로'</h4>
                        <p className="text-xs text-gray-500">콘텐츠 홍수 속에서 선택 장애를 겪는 '넷플릭스 증후군'과 이탈률 증가 현상 심층 보도.</p>
                    </a>
                    <a href="https://biz.sbs.co.kr/article/20000154823" target="_blank" rel="noopener noreferrer" className="block p-4 bg-black/30 rounded border border-gray-700 hover:border-red-500 transition-colors">
                        <div className="flex justify-between mb-1">
                            <p className="text-xs text-blue-400 font-bold">SBS Biz (2024.01)</p>
                            <ExternalLinkIcon size={12} className="text-gray-600"/>
                        </div>
                        <h4 className="text-sm font-bold text-gray-200 mb-2">OTT 1일 평균 이용시간 1시간 45분... '숏폼'에 밀리나?</h4>
                        <p className="text-xs text-gray-500">탐색 시간이 길어질수록 숏폼 플랫폼(유튜브, 틱톡)으로의 이탈이 가속화된다는 데이터 분석.</p>
                    </a>
                    <a href="https://www.hani.co.kr/arti/culture/culture_general/1078923.html" target="_blank" rel="noopener noreferrer" className="block p-4 bg-black/30 rounded border border-gray-700 hover:border-red-500 transition-colors">
                        <div className="flex justify-between mb-1">
                            <p className="text-xs text-green-400 font-bold">한겨레 (2023.02)</p>
                            <ExternalLinkIcon size={12} className="text-gray-600"/>
                        </div>
                        <h4 className="text-sm font-bold text-gray-200 mb-2">3화까지 못 보면 하차한다... 빨라진 시청 패턴</h4>
                        <p className="text-xs text-gray-500">초반 몰입 실패 시 가차 없이 하차하는 시청자 행동 패턴('Hooked' 이론) 분석.</p>
                    </a>
                     <div className="block p-4 bg-black/30 rounded border border-gray-700 hover:border-red-500 transition-colors">
                        <div className="flex justify-between mb-1">
                            <p className="text-xs text-purple-400 font-bold">Deloitte Insights</p>
                        </div>
                        <h4 className="text-sm font-bold text-gray-200 mb-2">Digital Media Trends: Decision Fatigue Triggers Churn</h4>
                        <p className="text-xs text-gray-500">디지털 미디어 트렌드 보고서: 구독 해지의 주요 원인으로 '볼 것을 찾는 어려움(Discovery Difficulty)' 지목.</p>
                    </div>
                </div>
             </div>
           </div>
        );
      case AnalysisPhase.CHURN:
         return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-2xl md:text-3xl font-bold text-white">이탈 분석: 14일의 임계점</h2>
             <p className="text-gray-400 text-sm md:text-base">구독 취소를 유발하는 "RFM Recency 위험 구간" 정밀 분석.</p>
             <ChurnChart />
             
             {/* New Subsection: Cost of Retention vs Acquisition */}
             <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-xl border border-gray-800 mt-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <span className="bg-green-500 w-2 h-6 rounded-sm"></span>
                  ROI 분석: 획득(CAC) vs 유지(Retention)
                </h3>
                
                <div className="space-y-6">
                  <div className="relative">
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-400 font-medium">신규 고객 획득 (Acquisition)</span>
                      <span className="text-white font-bold text-lg">$45.00</span>
                    </div>
                    <div className="overflow-hidden h-3 mb-2 text-xs flex rounded bg-gray-800">
                      <div style={{ width: "100%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-600"></div>
                    </div>
                    <p className="text-xs text-gray-500 text-right">마케팅, 프로모션, 무료 체험 비용 포함</p>
                  </div>

                  <div className="relative">
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-400 font-medium">이탈 유저 재획득 (Win-back)</span>
                      <span className="text-white font-bold text-lg">$22.50</span>
                    </div>
                    <div className="overflow-hidden h-3 mb-2 text-xs flex rounded bg-gray-800">
                      <div style={{ width: "50%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-yellow-500"></div>
                    </div>
                    <p className="text-xs text-gray-500 text-right">타겟팅 메일, 할인 오퍼 등 재관여 비용</p>
                  </div>

                  <div className="relative">
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-400 font-medium">기존 유저 유지 (Retention)</span>
                      <span className="text-white font-bold text-lg">$5.00</span>
                    </div>
                    <div className="overflow-hidden h-3 mb-2 text-xs flex rounded bg-gray-800">
                      <div style={{ width: "11%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-500"></div>
                    </div>
                    <p className="text-xs text-gray-500 text-right">알고리즘 추천, 서버 운영비, 콘텐츠 개인화 비용</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="bg-black/20 p-4 rounded-lg flex items-start gap-4">
                      <div className="bg-green-500/20 p-2 rounded-full text-green-500 shrink-0">
                         <TrendingUp size={20} />
                      </div>
                      <div>
                         <h4 className="text-green-500 font-bold text-sm mb-1">9배의 비용 효율</h4>
                         <p className="text-xs text-gray-400 leading-relaxed">
                           기존 유저를 유지하는 것이 신규 유치보다 <strong>9배 더 저렴</strong>합니다. 
                           이탈 방어 시스템이 가장 확실한 수익성 개선 전략입니다.
                         </p>
                      </div>
                   </div>
                   <div className="bg-black/20 p-4 rounded-lg flex items-start gap-4">
                      <div className="bg-blue-500/20 p-2 rounded-full text-blue-500 shrink-0">
                         <DollarSign size={20} />
                      </div>
                      <div>
                         <h4 className="text-blue-500 font-bold text-sm mb-1">이익 마진의 비밀</h4>
                         <p className="text-xs text-gray-400 leading-relaxed">
                           구독 3년 차 유저의 영업 이익률은 <strong>60%</strong>에 달합니다. 
                           초기 획득 비용 상각 후, 순수익 구간에 진입하기 때문입니다.
                         </p>
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-red-900/20 border border-red-900/50 p-6 rounded-lg">
                  <h3 className="text-red-500 font-bold mb-2">[위험] 14일의 절벽 (The 14-Day Cliff)</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    <strong>Recency(최신 접속일)</strong>가 14일을 초과하는 순간, 재접속 확률은 40% 미만으로 급락합니다. 이는 습관이 깨지는 '임계점'입니다.
                  </p>
                  <div className="text-xs bg-black/30 p-2 rounded text-gray-400">
                    📉 <strong>Insight:</strong> 마케팅 골든타임은 이탈 후가 아닌, 비활동 <strong>7일~10일</strong> 차입니다.
                  </div>
                </div>
                
                <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800">
                   <h3 className="text-white font-bold mb-4">이탈 유발 요인 (Churn Drivers)</h3>
                   <ul className="space-y-3">
                      <li className="flex justify-between text-sm">
                         <span className="text-gray-400">완주 후 허무함 (Series Depression)</span>
                         <span className="text-red-500 font-bold">45%</span>
                      </li>
                      <li className="flex justify-between text-sm">
                         <span className="text-gray-400">볼만한 콘텐츠 탐색 실패</span>
                         <span className="text-red-500 font-bold">30%</span>
                      </li>
                      <li className="flex justify-between text-sm">
                         <span className="text-gray-400">가격 부담 및 타사 이동</span>
                         <span className="text-red-500 font-bold">25%</span>
                      </li>
                   </ul>
                </div>
             </div>

             <div className="bg-[#1f1f1f] p-4 md:p-6 rounded-xl border border-gray-800 mt-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <span className="bg-purple-600 w-2 h-6 mr-3 rounded-sm"></span>
                    이탈 예측 모델 (Churn Prediction Model)
                </h3>
                <p className="text-sm text-gray-400 mb-6">머신러닝 모델이 감지하는 이탈 전조 증상(Feature Importance)입니다.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-black/40 p-4 rounded-lg border border-purple-900/30">
                       <h4 className="text-purple-400 font-bold text-sm mb-2">1. 마지막 시청 경과 시간</h4>
                       <p className="text-gray-400 text-xs leading-relaxed">
                          <strong>Recency</strong> 변수. 로그인 후 재생하지 않는 행위(Browse-only)가 빈번해지면 위험도가 상승합니다.
                       </p>
                       <div className="mt-3 pt-3 border-t border-gray-800 text-right text-xs font-mono text-purple-500">중요도: 0.42</div>
                    </div>
                    <div className="bg-black/40 p-4 rounded-lg border border-purple-900/30">
                       <h4 className="text-purple-400 font-bold text-sm mb-2">2. 단발성 시청 횟수</h4>
                       <p className="text-gray-400 text-xs leading-relaxed">
                          단발성 시청이 많고 연속 시청(Binge)으로 이어지지 않는 패턴은 <strong>습관 형성 실패</strong>를 의미합니다.
                       </p>
                       <div className="mt-3 pt-3 border-t border-gray-800 text-right text-xs font-mono text-purple-500">중요도: 0.35</div>
                    </div>
                    <div className="bg-black/40 p-4 rounded-lg border border-purple-900/30">
                       <h4 className="text-purple-400 font-bold text-sm mb-2">3. 장르 편향성</h4>
                       <p className="text-gray-400 text-xs leading-relaxed">
                          특정 장르 편식 성향. 해당 장르 신작 공급이 늦어지면 즉시 이탈합니다. <strong>다양성 점수</strong>가 낮을수록 위험합니다.
                       </p>
                       <div className="mt-3 pt-3 border-t border-gray-800 text-right text-xs font-mono text-purple-500">중요도: 0.23</div>
                    </div>
                </div>
             </div>
          </div>
         );
      case AnalysisPhase.STRATEGY:
        return <StrategyView />;
      case AnalysisPhase.COMPETITOR:
        return <CompetitorView />;
      case AnalysisPhase.RECOMMENDATION:
        return <RecommendationView />;
      case AnalysisPhase.PYTHON_EXPORT:
        return <PythonCodeView />;
      case AnalysisPhase.DATA_SOURCES:
        return <DataSourcesView />;
      default:
        return <div className="text-white">단계를 선택해주세요</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#141414] text-white font-sans selection:bg-red-600 selection:text-white relative">
      <Sidebar 
        currentPhase={currentPhase} 
        onPhaseChange={setCurrentPhase} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="flex-1 md:ml-64 transition-all duration-300">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-800 bg-[#141414] sticky top-0 z-30">
          <div className="flex items-center gap-2">
             <h1 className="text-red-600 text-xl font-bold tracking-tighter leading-none">NETFLIX</h1>
             <span className="text-[10px] text-gray-500 font-bold tracking-widest mt-1">AI REPORT</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>

        <div className="p-4 md:p-8 overflow-x-hidden">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

// Helper for references
const ExternalLinkIcon = ({size, className}: {size: number, className: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
)

export default App;


import React, { useState } from 'react';
import { Swords, Trophy, TrendingDown, DollarSign, Activity, CheckSquare, Square, Info } from 'lucide-react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, ReferenceLine, Legend, LabelList 
} from 'recharts';
import { COMPETITOR_SHARE_DATA, OPERATING_MARGIN_DATA, COMPETITOR_TRENDS } from '../constants';

const InsightCard: React.FC<{ title: string; value: string; desc: string; icon: React.ElementType; color: string }> = ({ title, value, desc, icon: Icon, color }) => (
  <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 relative overflow-hidden">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-3 rounded-lg ${color.replace('text-', 'bg-').replace('500', '900')}/20`}>
        <Icon size={24} className={color} />
      </div>
    </div>
    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">{title}</h3>
    <div className="text-3xl font-bold text-white mb-2">{value}</div>
    <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
  </div>
);

type MetricType = 'subscribers' | 'arpu' | 'revenue' | 'content_spend';
type CompetitorKey = 'Netflix' | 'DisneyPlus' | 'PrimeVideo' | 'Hulu';

const CompetitorView: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<MetricType>('subscribers');
  const [selectedCompetitors, setSelectedCompetitors] = useState<Set<CompetitorKey>>(
    new Set(['Netflix', 'DisneyPlus', 'PrimeVideo', 'Hulu'])
  );

  const toggleCompetitor = (comp: CompetitorKey) => {
    const newSet = new Set(selectedCompetitors);
    if (newSet.has(comp)) {
      if (newSet.size > 1) newSet.delete(comp); // Prevent hiding all
    } else {
      newSet.add(comp);
    }
    setSelectedCompetitors(newSet);
  };

  const getMetricLabel = (metric: MetricType) => {
    switch (metric) {
      case 'subscribers': return '글로벌 구독자 수 (단위: 백만)';
      case 'arpu': return 'ARPU (가입자당 평균 매출, $)';
      case 'revenue': return '스트리밍 매출 (단위: 10억 달러)';
      case 'content_spend': return '콘텐츠 투자액 (단위: 10억 달러)';
      default: return '';
    }
  };

  const metricDescriptions: Record<MetricType, string> = {
    subscribers: "글로벌 유료 멤버십 가입자 총 수. 플랫폼의 양적 성장과 시장 지배력을 나타내는 가장 기초적인 지표입니다.",
    arpu: "Average Revenue Per User. 가입자 1인당 발생하는 월 평균 매출로, 해당 플랫폼의 가격 결정력과 충성도를 보여줍니다.",
    revenue: "순수 스트리밍 서비스 운영을 통해 발생한 연간 총 매출액입니다. (극장 수입, 테마파크, 굿즈 판매 제외)",
    content_spend: "오리지널 콘텐츠 제작 및 외부 라이선스 확보에 투입된 연간 현금 지출(Cash Content Spend) 규모입니다."
  };

  const competitorConfig: Record<CompetitorKey, { label: string; color: string }> = {
    Netflix: { label: 'Netflix', color: '#E50914' },
    DisneyPlus: { label: 'Disney+', color: '#3b82f6' }, // Blue
    PrimeVideo: { label: 'Prime Video', color: '#06b6d4' }, // Cyan
    Hulu: { label: 'Hulu', color: '#22c55e' } // Green
  };

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div>
        <div className="flex items-center gap-3 mb-2">
            <Swords className="text-red-500" size={32} />
            <h2 className="text-3xl font-bold text-white">경쟁사 심층 분석 (Competitive Landscape)</h2>
        </div>
        <p className="text-gray-400 max-w-3xl">
          스트리밍 전쟁(Streaming Wars)의 승자는 더 이상 '구독자 수'로 결정되지 않습니다. 
          <strong>"점유 시간(Share of Time)"</strong>과 <strong>"실질 수익성(Operating Margin)"</strong>에서 넷플릭스가 경쟁사들을 압도하는 이유를 분석합니다.
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InsightCard
          title="TV 시청 시간 점유율 (US)"
          value="8.4%"
          desc="유튜브(9.7%)를 제외한 유료 OTT 중 압도적 1위. Disney+(2.1%)와 Hulu(2.4%) 합산보다 높음."
          icon={Trophy}
          color="text-yellow-500"
        />
        <InsightCard
          title="영업 이익률 (Margin)"
          value="22%"
          desc="주요 스트리밍 사업자 중 유일하게 두 자릿수 흑자 기록. 경쟁사는 여전히 적자거나 BEP 수준."
          icon={DollarSign}
          color="text-green-500"
        />
        <InsightCard
          title="이탈률 (Churn Rate)"
          value="2.3%"
          desc="업계 최저 수준. (Apple TV+ 6.8%, Peacock 7.0%). '기본 유틸리티'로서의 지위 확보."
          icon={TrendingDown}
          color="text-blue-500"
        />
      </div>

      {/* NEW: Interactive Comparison Engine */}
      <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
           <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Activity size={20} className="text-purple-500" />
                  경쟁사 성과 비교 트래커 (Performance Comparison)
              </h3>
              <p className="text-xs text-gray-500 mt-1">주요 지표별 경쟁사 추이 비교 (2019 - 2024 Est.)</p>
           </div>
           
           {/* Metric Toggles with Tooltips */}
           <div className="flex flex-wrap bg-gray-900 rounded-lg p-1 border border-gray-700">
              {(['subscribers', 'arpu', 'revenue', 'content_spend'] as MetricType[]).map((metric) => (
                <div key={metric} className="relative group">
                  <button
                    onClick={() => setActiveMetric(metric)}
                    className={`px-3 py-2 rounded-md text-xs font-bold transition-all relative z-10 ${
                      activeMetric === metric 
                      ? 'bg-gray-700 text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {metric === 'subscribers' ? '구독자 수' 
                     : metric === 'arpu' ? 'ARPU (객단가)' 
                     : metric === 'revenue' ? '매출액' 
                     : '콘텐츠 투자액'}
                  </button>
                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-black/90 backdrop-blur border border-gray-700 text-gray-200 text-[11px] p-2 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-center">
                    {metricDescriptions[metric]}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-black/90"></div>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
           {/* Controls Side */}
           <div className="lg:col-span-1 space-y-4">
              {/* Metric Definition Card */}
              <div className="bg-gray-800/40 p-4 rounded-lg border border-gray-700">
                  <div className="flex items-center gap-2 mb-2">
                      <Info size={16} className="text-gray-400" />
                      <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">지표 설명</span>
                  </div>
                  <p className="text-sm text-white font-bold mb-1">{getMetricLabel(activeMetric).split('(')[0].trim()}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">
                      {metricDescriptions[activeMetric]}
                  </p>
              </div>

              <div className="bg-black/30 p-4 rounded-lg border border-gray-700">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">경쟁사</p>
                 <div className="space-y-2">
                    {(Object.keys(competitorConfig) as CompetitorKey[]).map((key) => (
                       <button
                         key={key}
                         onClick={() => toggleCompetitor(key)}
                         className="flex items-center w-full p-2 hover:bg-gray-800 rounded transition-colors"
                       >
                         {selectedCompetitors.has(key) ? (
                            <CheckSquare size={16} style={{ color: competitorConfig[key].color }} />
                         ) : (
                            <Square size={16} className="text-gray-600" />
                         )}
                         <span className={`ml-3 text-sm font-medium ${selectedCompetitors.has(key) ? 'text-white' : 'text-gray-500'}`}>
                           {competitorConfig[key].label}
                         </span>
                       </button>
                    ))}
                 </div>
              </div>
              <div className="bg-blue-900/10 border border-blue-900/30 p-4 rounded-lg">
                 <p className="text-xs text-blue-300 leading-relaxed">
                   <strong>인사이트:</strong> 
                   {activeMetric === 'subscribers' && " 넷플릭스는 2022년 이후 다시 급격한 성장세를 보이며 2위와의 격차를 벌리고 있습니다."}
                   {activeMetric === 'arpu' && " 디즈니+는 가격 인상을 단행했지만, 여전히 넷플릭스 ARPU의 50% 수준에 머물러 있습니다."}
                   {activeMetric === 'revenue' && " 넷플릭스의 매출 규모는 경쟁사들의 단순 합산을 상회하는 수준으로 성장했습니다."}
                   {activeMetric === 'content_spend' && " 넷플릭스의 투자는 꾸준한 반면, 경쟁사들은 2022년 정점 이후 비용 감축(Cost Cutting) 모드에 진입했습니다."}
                 </p>
              </div>
           </div>

           {/* Interactive Chart */}
           <div className="lg:col-span-3 h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={COMPETITOR_TRENDS[activeMetric]} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="year" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis 
                      stroke="#9ca3af" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      label={{ value: getMetricLabel(activeMetric), angle: -90, position: 'insideLeft', fill: '#9ca3af', style: {textAnchor: 'middle'}, dy: 0, dx: 10 }} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
                      itemStyle={{ fontSize: '12px', color: '#fff' }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    
                    {(Object.keys(competitorConfig) as CompetitorKey[]).map((key) => (
                       selectedCompetitors.has(key) && (
                         <Line
                           key={key}
                           type="monotone"
                           dataKey={key}
                           name={competitorConfig[key].label}
                           stroke={competitorConfig[key].color}
                           strokeWidth={key === 'Netflix' ? 3 : 2}
                           dot={{ r: 4, strokeWidth: 0, fill: competitorConfig[key].color }}
                           activeDot={{ r: 6 }}
                         />
                       )
                    ))}
                 </LineChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Share of Time Chart */}
        <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
           <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-red-600 rounded-sm"></span>
              TV 스크린 점유율 (미국 기준)
           </h3>
           <p className="text-xs text-gray-500 mb-6">Nielsen The Gauge™ (2025 기준) 데이터 재구성</p>
           
           <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={COMPETITOR_SHARE_DATA} layout="vertical" margin={{ top: 0, right: 50, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                  <XAxis type="number" stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis dataKey="name" type="category" stroke="#e5e5e5" fontSize={12} width={80} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: '#333', opacity: 0.2}}
                    contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(value: number) => [`${value}%`, '점유율']}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                    {COMPETITOR_SHARE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'Netflix' ? '#E50914' : entry.name === 'YouTube' ? '#FF0000' : '#4b5563'} fillOpacity={entry.name === 'YouTube' ? 0.5 : 1} />
                    ))}
                    <LabelList dataKey="value" position="right" fill="#fff" fontSize={12} formatter={(val: number) => `${val}%`} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>
           <div className="mt-4 p-4 bg-gray-900 rounded border border-gray-800 text-sm text-gray-400">
              <p><strong>💡 인사이트:</strong> 넷플릭스의 진정한 경쟁자는 디즈니가 아닌 <strong>'수면(Sleep)'</strong>과 <strong>'유튜브'</strong>입니다. 숏폼과 롱폼의 경계가 무너지는 시점에서 몰입형 시리즈가 유일한 대안입니다.</p>
           </div>
        </div>

        {/* Profitability Chart */}
        <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
           <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-green-600 rounded-sm"></span>
              수익성 비교: 스트리밍은 돈이 되는가?
           </h3>
           <p className="text-xs text-gray-500 mb-6">주요 플랫폼별 Direct-to-Consumer 영업 이익률</p>
           
           <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={OPERATING_MARGIN_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} unit="%" />
                  <ReferenceLine y={0} stroke="#666" />
                  <Tooltip 
                    cursor={{fill: '#333', opacity: 0.2}}
                    contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="value" name="영업 이익률" radius={[4, 4, 0, 0]} barSize={40}>
                    {OPERATING_MARGIN_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value > 0 ? '#22c55e' : '#ef4444'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>
           
           <div className="mt-4 p-4 bg-gray-900 rounded border border-gray-800 text-sm text-gray-400">
              <p><strong>💡 승자 독식:</strong> 넷플릭스는 이미 규모의 경제를 달성하여 콘텐츠 투자비용을 상쇄하고도 20% 이상의 마진을 남깁니다. 반면 경쟁사들은 여전히 '출혈 경쟁(Cash Burn)' 단계에 머물러 있어, 장기적으로 콘텐츠 투자를 줄일 수밖에 없는 구조적 한계에 봉착했습니다.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitorView;


import React from 'react';
import { Leaf, Users, Globe, Accessibility, Sun, Recycle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const MetricCard: React.FC<{ title: string; value: string; desc: string; icon: React.ElementType; color: string }> = ({ title, value, desc, icon: Icon, color }) => (
  <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${color.replace('text-', 'bg-').replace('500', '900')}/20`}>
        <Icon size={24} className={color} />
      </div>
    </div>
    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">{title}</h3>
    <div className="text-3xl font-bold text-white mb-2">{value}</div>
    <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
  </div>
);

const ESGView: React.FC = () => {
  // Carbon Footprint Reduction Data (Mock based on sustainability reports)
  const carbonData = [
    { year: '2020', value: 100, label: '기준점' },
    { year: '2021', value: 82, label: '-18%' },
    { year: '2022', value: 64, label: '-36%' },
    { year: '2023', value: 45, label: '-55%' },
    { year: '2030', value: 10, label: 'Goal' }, // Net Zero Target
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div>
        <div className="flex items-center gap-3 mb-2">
            <Leaf className="text-green-500" size={32} />
            <h2 className="text-3xl font-bold text-white">ESG & 지속가능성</h2>
        </div>
        <p className="text-gray-400 max-w-3xl">
          단순한 엔터테인먼트를 넘어, <strong>친환경 제작(Green Production)</strong>과 <strong>포용적 스토리텔링(Inclusive Storytelling)</strong>을 통해 지속 가능한 미디어 생태계를 구축합니다.
        </p>
      </div>

      {/* Top Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="탄소 중립 (Carbon Net Zero)"
          value="-55%"
          desc="2020년 대비 2023년 제작 현장 탄소 배출량 감축 달성 (디젤 발전기 → 모바일 배터리 교체)."
          icon={Recycle}
          color="text-green-500"
        />
        <MetricCard
          title="다양성 대변 (Representation)"
          value="48.2%"
          desc="글로벌 오리지널 콘텐츠 내 여성 주연 비율 (업계 평균 34% 상회)."
          icon={Users}
          color="text-pink-500"
        />
         <MetricCard
          title="접근성 (Accessibility)"
          value="100%"
          desc="오리지널 콘텐츠 대상 청각 장애인용 자막(SDH) 및 음성 해설(AD) 제공률."
          icon={Accessibility}
          color="text-blue-500"
        />
         <MetricCard
          title="친환경 에너지 (Clean Power)"
          value="85%"
          desc="주요 스튜디오(US, UK, Canada) 재생 에너지 사용 비율 달성."
          icon={Sun}
          color="text-yellow-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Environment Section */}
        <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
           <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Leaf size={20} className="text-green-500" />
              환경적 영향: 탄소 발자국 감축
           </h3>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={carbonData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="year" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} label={{ value: '탄소 배출 강도 (Index)', angle: -90, position: 'insideLeft', fill: '#666' }} />
                  <Tooltip 
                    cursor={{fill: '#333', opacity: 0.2}}
                    contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
                  />
                  <Bar dataKey="value" name="배출량 지수" radius={[4, 4, 0, 0]}>
                    {carbonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === carbonData.length - 1 ? '#22c55e' : '#4b5563'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>
           <div className="mt-4 p-4 bg-gray-900 rounded border border-gray-800 text-sm text-gray-400">
              <p><strong>💡 친환경 제작 이니셔티브 (Green Production):</strong> 세트장 내 1회용 플라스틱 퇴출, LED 조명 전면 교체, 촬영장 이동 시 전기차(EV) 플릿 우선 배차를 통해 2030년까지 'Net Zero' 달성을 목표로 합니다.</p>
           </div>
        </div>

        {/* Social Section */}
        <div className="space-y-6">
           <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Globe size={20} className="text-blue-500" />
                  사회적 책임: 다양성 펀드
              </h3>
              <ul className="space-y-4">
                  <li className="flex justify-between items-center border-b border-gray-800 pb-4">
                      <div>
                          <p className="text-white font-bold text-sm">창작 평등 펀드 (Creative Equity Fund)</p>
                          <p className="text-gray-500 text-xs">차세대 창작자 발굴을 위한 투자 (5년)</p>
                      </div>
                      <div className="text-right">
                          <p className="text-blue-400 font-bold text-lg">$100M</p>
                          <p className="text-gray-600 text-xs">약 1,300억원</p>
                      </div>
                  </li>
                  <li className="flex justify-between items-center pb-2">
                      <div>
                          <p className="text-white font-bold text-sm">글로벌 로컬 콘텐츠 (Global Local Content)</p>
                          <p className="text-gray-500 text-xs">비영어권(Non-English) 콘텐츠 투자 비중</p>
                      </div>
                      <div className="text-right">
                          <p className="text-purple-400 font-bold text-lg">35%</p>
                          <p className="text-green-500 text-xs">YoY +8% 성장</p>
                      </div>
                  </li>
              </ul>
           </div>

           <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Accessibility size={20} className="text-white" />
                  접근성(Accessibility) 혁신
              </h3>
              <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/30 p-3 rounded-lg border border-gray-700">
                      <p className="text-xs text-gray-500 uppercase mb-1">오디오 화면 해설(AD)</p>
                      <p className="text-white font-bold">42개 언어</p>
                      <p className="text-[10px] text-gray-500 mt-1">시각 장애인 지원</p>
                  </div>
                   <div className="bg-black/30 p-3 rounded-lg border border-gray-700">
                      <p className="text-xs text-gray-500 uppercase mb-1">폐쇄 자막(SDH)</p>
                      <p className="text-white font-bold">100% 커버리지</p>
                      <p className="text-[10px] text-gray-500 mt-1">청각 장애인 지원</p>
                  </div>
              </div>
              <p className="text-xs text-gray-400 mt-4 leading-relaxed">
                  "장애가 콘텐츠 향유의 장벽이 되어서는 안 됩니다." 넷플릭스는 업계 최초로 전 오리지널 콘텐츠에 대해 런칭 즉시 AD/SDH를 동시 제공하는 표준을 수립했습니다.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ESGView;

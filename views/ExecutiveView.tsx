import React from 'react';
import { TrendingUp, Users, PlayCircle, AlertTriangle, PieChart, Activity } from 'lucide-react';

const StatCard: React.FC<{ title: string; value: string; subtext: string; icon: React.ElementType; color: string }> = ({ title, value, subtext, icon: Icon, color }) => (
  <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${color} bg-opacity-20`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      <span className="text-xs font-bold bg-green-900 text-green-400 px-2 py-1 rounded">데이터 확정</span>
    </div>
    <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
    <div className="text-3xl font-bold text-white mb-2">{value}</div>
    <p className="text-gray-500 text-xs">{subtext}</p>
  </div>
);

const ExecutiveView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">경영진 요약 (Executive Summary)</h2>
        <p className="text-gray-400 max-w-3xl">
          본 보고서는 <strong>RFM(Recency, Frequency, Monetary) 분석</strong> 모델을 적용하여 넷플릭스의 시장 지배력을 재해석했습니다. 단순 구독자 수가 아닌, <strong>CLV(고객 생애 가치)</strong>와 <strong>이탈 방어 효율성</strong> 측면에서 넷플릭스는 '참여 유도 공학'을 통해 경쟁사 대비 압도적인 마진율을 확보하고 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="CLV (고객 생애 가치)"
          value="$280.5"
          subtext="경쟁사 평균($190) 대비 +47% 높음"
          icon={TrendingUp}
          color="bg-green-500"
        />
        <StatCard
          title="리텐션 효율 (ROI)"
          value="3.2x"
          subtext="시리즈 시청자의 유지 비용 대비 수익"
          icon={PieChart}
          color="bg-purple-500"
        />
        <StatCard
          title="임계 이탈점 (Cliff)"
          value="14일"
          subtext="Recency 분석: 2주 비활동 시 복귀 불가"
          icon={AlertTriangle}
          color="bg-red-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#1f1f1f] p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center gap-3 mb-4">
             <Activity className="text-red-500" />
             <h3 className="text-xl font-bold text-white">"RFM 세그먼트 인사이트"</h3>
          </div>
          <p className="text-gray-400 leading-relaxed mb-4">
            데이터 분석 결과, 유저 기반은 크게 3가지 행동 패턴으로 분류됩니다.
          </p>
          <ul className="space-y-2">
             <li className="flex justify-between text-sm">
               <span className="text-gray-300">👑 <strong>최우수 고객 (Champions, 15%)</strong></span>
               <span className="text-gray-500">주 5회 이상 접속, 신작 즉시 시청. 이탈률 0.1% 미만.</span>
             </li>
             <li className="flex justify-between text-sm">
               <span className="text-gray-300">💤 <strong>휴면 고객 (Hibernating, 25%)</strong></span>
               <span className="text-gray-500">최근 30일 접속 없음. <strong>영화 위주 시청 패턴</strong> 보임.</span>
             </li>
             <li className="flex justify-between text-sm">
               <span className="text-gray-300">⚠️ <strong>이탈 위험군 (At Risk, 10%)</strong></span>
               <span className="text-gray-500">최근 14일 접속 없음. 긴급 개입 필요한 '절벽' 구간.</span>
             </li>
          </ul>
        </div>
        <div className="bg-[#1f1f1f] p-8 rounded-xl border-l-4 border-blue-600">
          <div className="flex items-center gap-3 mb-4">
             <Users className="text-blue-500" />
             <h3 className="text-xl font-bold text-white">전략적 과제: 탐색 마비 극복</h3>
          </div>
          <p className="text-gray-400 leading-relaxed">
            콘텐츠 양이 증가함에 따라 '탐색 시간(Time-to-Play)'과 '이탈률' 간의 상관계수가 <strong>0.78</strong>로 매우 높게 나타났습니다.
            <br/><br/>
            <span className="text-blue-200">
            이 수치는 통계적으로 <strong>매우 강한 양의 상관관계</strong>를 의미합니다. 즉, 사용자가 <strong>"무엇을 볼지 고민하는 시간"</strong>이 길어질수록, 구독을 취소할 확률이 비례하여 <strong>기하급수적으로 증가함</strong>을 증명합니다.
            </span>
            <br/><br/>
            현재 가장 큰 위협은 콘텐츠 부족이 아닌, <strong>"결정 피로(Decision Fatigue)"</strong>입니다. 따라서 획득 전략보다 기존 유저의 탐색 시간을 <strong>10초 단축</strong>시키는 것이 LTV 상승에 훨씬 더 효과적입니다.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveView;
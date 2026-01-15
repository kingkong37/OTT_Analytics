import React from 'react';
import { Target, Link, Bell, Crown, Zap, AlertOctagon, Moon, ArrowRight } from 'lucide-react';

const StrategyCard: React.FC<{ title: string; trigger: string; action: string; impact: string; icon: React.ElementType }> = ({ title, trigger, action, impact, icon: Icon }) => (
  <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800 relative overflow-hidden group hover:border-red-900 transition-all duration-300">
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon size={100} className="text-white" />
    </div>
    
    <div className="relative z-10">
      <h3 className="text-xl font-bold text-red-500 mb-6 flex items-center gap-2">
        <Icon size={20} />
        {title}
      </h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">분석 트리거 (Analysis Trigger)</p>
          <p className="text-white font-medium">{trigger}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">제안된 조치 (Proposed Action)</p>
          <p className="text-gray-300">{action}</p>
        </div>
        <div className="pt-4 border-t border-gray-800">
          <p className="text-xs uppercase tracking-widest text-green-500 mb-1">예상 효과 (Expected Impact)</p>
          <p className="text-white font-bold">{impact}</p>
        </div>
      </div>
    </div>
  </div>
);

const RFMSegmentCard: React.FC<{ 
  segment: string; 
  desc: string; 
  strategy: string; 
  content: string; 
  channel: string; 
  icon: React.ElementType; 
  color: string 
}> = ({ segment, desc, strategy, content, channel, icon: Icon, color }) => (
  <div className={`bg-black/40 p-6 rounded-xl border ${color.replace('text-', 'border-').replace('400', '900')} flex flex-col h-full`}>
    <div className="flex items-center gap-3 mb-4">
      <div className={`p-2 rounded-lg bg-gray-900 ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <h4 className={`text-lg font-bold ${color}`}>{segment}</h4>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
    </div>
    
    <div className="space-y-4 flex-1">
      <div className="bg-[#1f1f1f] p-3 rounded border border-gray-800">
        <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Core Strategy</span>
        <span className="text-white font-semibold text-sm">{strategy}</span>
      </div>
      
      <div>
        <div className="flex items-center gap-2 mb-1">
            <ArrowRight size={12} className={color} />
            <span className="text-xs font-bold text-gray-300">Targeted Content (혜택)</span>
        </div>
        <p className="text-sm text-gray-400 pl-5 leading-relaxed">{content}</p>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-1">
            <ArrowRight size={12} className={color} />
            <span className="text-xs font-bold text-gray-300">Channel & Timing (전달)</span>
        </div>
        <p className="text-sm text-gray-400 pl-5 leading-relaxed">{channel}</p>
      </div>
    </div>
  </div>
);

const StrategyView: React.FC = () => {
  return (
    <div className="space-y-10 animate-fade-in pb-10">
      {/* High Level Strategy Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">전략적 제안 (Strategic Intervention)</h2>
          <p className="text-gray-400">LTV(생애 가치)를 극대화하고 이탈(Churn)을 최소화하기 위한 데이터 기반 개입 전략입니다.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StrategyCard
            title="절벽 방어 (Defend the Cliff)"
            icon={Bell}
            trigger="사용자 10일간 비활동 (14일 절벽 접근)"
            action="단순 썸네일이 아닌 과거 시청 기록을 기반으로 한 '시리즈 하이라이트 릴' 푸시 알림 발송."
            impact="비활동 시간을 리셋하여 이탈 확률 20% 감소."
          />
          <StrategyCard
            title="브릿지 전략 (The Bridge)"
            icon={Link}
            trigger="사용자가 영화 시청 완료 (고위험 이탈군)"
            action="크레딧 직후 톤이 유사한 시리즈의 1화(S1E1)를 자동 재생. 메뉴로 돌아가지 않게 함."
            impact="'단일 세션' 사용자를 '정주행(Binge)' 사용자로 전환."
          />
          <StrategyCard
            title="루틴 형성 (Routine Building)"
            icon={Target}
            trigger="불규칙한 로그인 패턴 감지"
            action="'K-콘텐츠 목요일' 등 매주 특정 요일에 콘텐츠를 공개하여 시청 습관 형성."
            impact="DAU/MAU(일간/월간 활성 사용자) 비율 안정화."
          />
        </div>
      </section>

      <div className="w-full h-px bg-gray-800" />

      {/* RFM Action Plan Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
            <div className="bg-red-600 w-1.5 h-8 rounded-sm"></div>
            <div>
                <h2 className="text-2xl font-bold text-white">RFM 세그먼트별 실행 계획 (Action Plan)</h2>
                <p className="text-gray-400 text-sm">사용자 상태(Recency/Frequency)에 따른 맞춤형 타겟팅 매트릭스</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <RFMSegmentCard 
                segment="최우수 고객"
                desc="R: High / F: High (상위 15%)"
                strategy="Reward & Evangelism (보상 및 전파)"
                content="신규 대작 시리즈 1화 '선공개(Early Access)' 권한, 오프라인 이벤트 초대, 감독판/비하인드 영상 독점 제공."
                channel="In-App VIP 배지 노출, 글로벌 런칭 24시간 전 'D-1 프리미어' 알림 (특별 대우 강조)."
                icon={Crown}
                color="text-yellow-400"
            />
             <RFMSegmentCard 
                segment="잠재 충성 고객"
                desc="R: High / F: Medium (잠재력 높음)"
                strategy="Upsell to Binge (습관 형성 유도)"
                content="취향 매칭률 98% 이상의 'Cross-Genre' 추천. (예: 스릴러 영화 시청자 → 범죄 다큐멘터리 시리즈 연결)."
                channel="금요일 오후 6시(퇴근/하교 시간)에 '주말 순삭(Weekend Binge)' 키워드로 큐레이션 푸시 발송."
                icon={Zap}
                color="text-blue-400"
            />
             <RFMSegmentCard 
                segment="이탈 위험군"
                desc="R: Low / F: High History (이탈 임박)"
                strategy="Urgent Reactivation (긴급 방어)"
                content="과거 시청 중단한 시리즈의 'Recap(요약)' 영상 및 소셜에서 화제가 된 '하이라이트 Shorts' 클립 제공."
                channel="비활동 9일차: '놓치고 계신 이야기' 이메일 / 12일차(절벽 직전): 모바일 전면 알림."
                icon={AlertOctagon}
                color="text-orange-500"
            />
             <RFMSegmentCard 
                segment="휴면 고객"
                desc="R: Low / F: Low (장기 비활동)"
                strategy="Win-Back (진입 장벽 최소화)"
                content="90분 내외의 가벼운 '킬링타임 무비' 또는 심리적 부담이 적은 '향수 자극 시트콤(Friends, Office)'."
                channel="월간 'Netflix Top 10' 뉴스레터, 외부 SNS 리타겟팅 광고(Re-targeting Ads) 활용."
                icon={Moon}
                color="text-gray-400"
            />
        </div>
      </section>
    </div>
  );
};

export default StrategyView;
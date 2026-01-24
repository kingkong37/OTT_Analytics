
import React from 'react';
import { LayoutDashboard, BarChart3, Film, Users, Zap, Activity, Terminal, Database, Swords, Sparkles, BrainCircuit } from 'lucide-react';
import { AnalysisPhase } from '../types';

interface SidebarProps {
  currentPhase: AnalysisPhase;
  onPhaseChange: (phase: AnalysisPhase) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPhase, onPhaseChange }) => {
  const menuItems = [
    { id: AnalysisPhase.EXECUTIVE, label: '핵심 인사이트', icon: LayoutDashboard },
    { id: AnalysisPhase.MARKET, label: '시장 분석', icon: BarChart3 },
    { id: AnalysisPhase.CONTENT, label: '콘텐츠 전략', icon: Film },
    { id: AnalysisPhase.COMPETITOR, label: '경쟁사 심층 분석', icon: Swords },
    { id: AnalysisPhase.RECOMMENDATION, label: '콘텐츠 시뮬레이션', icon: BrainCircuit },
    { id: AnalysisPhase.BEHAVIOR, label: '사용자 행동', icon: Users },
    { id: AnalysisPhase.CHURN, label: '이탈 및 유지', icon: Activity },
    { id: AnalysisPhase.STRATEGY, label: '전략적 제안', icon: Zap },
    { id: AnalysisPhase.PYTHON_EXPORT, label: '개발자 센터 (Code)', icon: Terminal },
    { id: AnalysisPhase.DATA_SOURCES, label: '데이터 출처', icon: Database },
  ];

  return (
    <div className="w-64 bg-black border-r border-gray-800 flex flex-col h-screen fixed left-0 top-0 z-10">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-red-600 text-3xl font-bold tracking-tighter leading-none">NETFLIX</h1>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-900/20 rounded border border-blue-500/30">
             <Sparkles size={12} className="text-blue-400" />
             <span className="text-[9px] font-bold text-blue-400 tracking-widest">AI 스튜디오</span>
          </div>
        </div>
        <p className="text-gray-500 text-xs uppercase tracking-widest">전략 분석 보고서</p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPhase === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPhaseChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-all duration-200 ${
                isActive
                  ? 'bg-red-600/10 text-red-500 border-l-4 border-red-600'
                  : 'text-gray-400 hover:bg-gray-900 hover:text-gray-100'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-gray-900">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
            AI
          </div>
          <div>
            <p className="text-sm text-white font-medium">Google AI 스튜디오</p>
            <p className="text-xs text-gray-600">선임 분석가</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

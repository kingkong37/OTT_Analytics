import React from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { RFM_SCATTER_DATA } from '../../constants';
import { ScatterDataPoint } from '../../types';

const RFMScatterChart: React.FC = () => {
  // Group data for legend purposes
  const champions = RFM_SCATTER_DATA.filter(d => d.segment === 'Champions');
  const loyalists = RFM_SCATTER_DATA.filter(d => d.segment === 'Potential Loyalist');
  const atRisk = RFM_SCATTER_DATA.filter(d => d.segment === 'At Risk');
  const hibernating = RFM_SCATTER_DATA.filter(d => d.segment === 'Hibernating');

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data: ScatterDataPoint = payload[0].payload;
      
      // Determine colors, Korean names, and Recommended Actions
      let segmentColor = '#9ca3af';
      let segmentKorean = '휴면 고객';
      let action = '킬링타임 무비 추천 & 복귀 뉴스레터 발송';
      
      if (data.segment === 'Champions') {
        segmentColor = '#fbbf24';
        segmentKorean = '최우수 고객';
        action = '신규 시즌 얼리 액세스(Early Access) 제공';
      } else if (data.segment === 'Potential Loyalist') {
        segmentColor = '#60a5fa';
        segmentKorean = '잠재 충성 고객';
        action = '취향 기반 크로스 장르(Cross-Genre) 추천';
      } else if (data.segment === 'At Risk') {
        segmentColor = '#f97316';
        segmentKorean = '이탈 위험군';
        action = '시리즈 요약(Recap) 및 숏폼 하이라이트 제공';
      }

      // Calculate Churn Risk based on Recency
      let churnRisk = 'Low';
      let churnColor = 'text-green-500';
      if (data.recency > 21) {
        churnRisk = 'Very High (>80%)';
        churnColor = 'text-red-600';
      } else if (data.recency > 14) {
        churnRisk = 'High (>50%)';
        churnColor = 'text-red-500';
      } else if (data.recency > 7) {
        churnRisk = 'Medium (20-50%)';
        churnColor = 'text-yellow-500';
      } else {
        churnRisk = 'Low (<5%)';
        churnColor = 'text-green-500';
      }

      // Calculate Engagement Score (Weighted sum: Frequency * 8 + Monetary / 25)
      // Max capped at 100 for visualization
      const rawScore = (data.frequency * 8) + (data.monetary / 25);
      const engagementScore = Math.min(100, Math.round(rawScore));
      
      // Score Color Logic
      let scoreColor = 'bg-green-500';
      if(engagementScore < 40) scoreColor = 'bg-red-500';
      else if(engagementScore < 70) scoreColor = 'bg-yellow-500';

      return (
        <div className="bg-[#141414] border border-gray-700 p-4 rounded-xl shadow-2xl min-w-[280px] backdrop-blur-sm bg-opacity-95 z-50">
            {/* Header */}
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segmentColor, boxShadow: `0 0 8px ${segmentColor}` }}></div>
                    <div>
                        <p className="text-white font-bold text-base leading-none">{data.id}</p>
                        <p className="text-xs mt-1 font-medium" style={{ color: segmentColor }}>{segmentKorean}</p>
                    </div>
                </div>
                <div className="text-right">
                     <span className="block text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">Engage Score</span>
                     <div className="flex items-center justify-end gap-2">
                        <span className="text-white font-mono font-bold text-sm">{engagementScore}/100</span>
                     </div>
                     <div className="w-16 h-1 bg-gray-800 rounded-full mt-1 ml-auto overflow-hidden">
                        <div className={`h-full ${scoreColor} rounded-full`} style={{ width: `${engagementScore}%` }}></div>
                     </div>
                </div>
            </div>
            
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 mb-3">
                 <div className="bg-[#1f1f1f] p-2.5 rounded border border-gray-800">
                     <span className="text-[10px] text-gray-500 uppercase block mb-1">Recency (미접속)</span>
                     <span className="text-white font-mono text-sm">{data.recency}일</span>
                 </div>
                 <div className="bg-[#1f1f1f] p-2.5 rounded border border-gray-800">
                     <span className="text-[10px] text-gray-500 uppercase block mb-1">Frequency (주간)</span>
                     <span className="text-white font-mono text-sm">{data.frequency}회</span>
                 </div>
                 <div className="bg-[#1f1f1f] p-2.5 rounded border border-gray-800">
                     <span className="text-[10px] text-gray-500 uppercase block mb-1">LTV (가치)</span>
                     <span className="text-green-400 font-mono text-sm font-bold">${data.monetary}</span>
                 </div>
                 <div className="bg-[#1f1f1f] p-2.5 rounded border border-gray-800">
                     <span className="text-[10px] text-gray-500 uppercase block mb-1">Churn Risk</span>
                     <span className={`font-mono text-sm font-bold ${churnColor}`}>{churnRisk}</span>
                 </div>
            </div>

            {/* Recommended Action */}
            <div className="bg-blue-900/10 border border-blue-900/30 p-3 rounded-lg flex items-start gap-2.5">
                <span className="text-blue-400 text-sm mt-0.5">⚡</span>
                <div>
                    <span className="text-[10px] text-blue-400 uppercase tracking-wide block mb-0.5 font-semibold">Recommended Action</span>
                    <span className="text-xs text-blue-100 leading-snug block">{action}</span>
                </div>
            </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[500px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800">
      <div className="flex justify-between items-center mb-4">
          <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">RFM 유저 세그먼트 분포</h3>
          <div className="text-xs text-gray-500 bg-black/30 px-3 py-1.5 rounded flex items-center gap-2">
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              X: 최근성 | Y: 빈도 | Size: LTV 가치
          </div>
      </div>
      
      <ResponsiveContainer width="100%" height="88%">
        <ScatterChart
          margin={{ top: 20, right: 30, bottom: 20, left: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} horizontal={false} />
          
          <XAxis 
            type="number" 
            dataKey="recency" 
            name="최근성" 
            unit="일" 
            stroke="#666" 
            label={{ 
              value: '최근성 (마지막 접속 경과일)', 
              position: 'insideBottom', 
              offset: -10,
              fill: '#999', 
              fontSize: 12 
            }}
            domain={[0, 60]}
            reversed={false}
            tick={{ fill: '#666', fontSize: 11 }}
          />
          <YAxis 
            type="number" 
            dataKey="frequency" 
            name="빈도" 
            unit="회" 
            stroke="#666" 
            label={{ 
              value: '빈도 (주간 방문 횟수)', 
              angle: -90, 
              position: 'insideLeft', 
              dy: 50,
              dx: 0,
              fill: '#999', 
              fontSize: 12 
            }}
            tick={{ fill: '#666', fontSize: 11 }}
          />
          {/* Reduced range for smaller bubbles (approx 50%) */}
          <ZAxis type="number" dataKey="monetary" range={[10, 150]} name="LTV" />
          
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#555' }} />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }} 
            iconSize={10}
            formatter={(value) => <span style={{ color: '#999', fontSize: '12px', marginRight: '10px' }}>{value}</span>}
          />

          <Scatter 
            name="최우수 고객" 
            data={champions} 
            fill="#fbbf24" 
            shape="star" 
            legendType="star"
          />
          <Scatter 
            name="잠재 충성 고객" 
            data={loyalists} 
            fill="#60a5fa" 
            shape="circle" 
            legendType="circle"
          />
          <Scatter 
            name="이탈 위험군" 
            data={atRisk} 
            fill="#f97316" 
            shape="triangle" 
            legendType="triangle"
          />
          <Scatter 
            name="휴면 고객" 
            data={hibernating} 
            fill="#9ca3af" 
            shape="diamond" 
            legendType="diamond"
          />

        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RFMScatterChart;
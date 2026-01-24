import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Label
} from 'recharts';
import { DISCOVERY_RATE_DATA } from '../../constants';

const DiscoveryChart: React.FC = () => {
  return (
    <div className="w-full h-[350px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800">
      <h3 className="text-gray-400 text-sm font-medium mb-6 uppercase tracking-wider">탐색 시간 vs 만족도 상관관계 (Time to Discovery)</h3>
      <ResponsiveContainer width="100%" height="85%">
        <ComposedChart data={DISCOVERY_RATE_DATA} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <defs>
            <linearGradient id="colorSatisfaction" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorChurnRisk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#666" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            dy={10} 
            label={{ value: '탐색 시간 (분)', position: 'insideBottom', offset: -10, fill: '#666', fontSize: 11 }}
          />
          <YAxis 
            yAxisId="left" 
            stroke="#22c55e" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            unit="%"
            label={{ value: '시청 전환율 (만족도)', angle: -90, position: 'insideLeft', fill: '#22c55e', fontSize: 11 }}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            stroke="#ef4444" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            unit="%"
            label={{ value: '세션 이탈 확률', angle: 90, position: 'insideRight', fill: '#ef4444', fontSize: 11 }}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          
          <ReferenceLine x="10분" stroke="#fbbf24" strokeDasharray="3 3" yAxisId="left">
             <Label value="피로 임계점" position="top" fill="#fbbf24" fontSize={11} />
          </ReferenceLine>

          <Area 
            yAxisId="left" 
            type="monotone" 
            dataKey="value" 
            name="시청 전환율" 
            stroke="#22c55e" 
            fill="url(#colorSatisfaction)" 
            strokeWidth={3}
          />
          <Line 
            yAxisId="right" 
            type="monotone" 
            dataKey="value2" 
            name="이탈 위험도" 
            stroke="#ef4444" 
            strokeWidth={3} 
            dot={{ r: 4, strokeWidth: 0, fill: '#ef4444' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DiscoveryChart;
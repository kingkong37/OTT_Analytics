
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label
} from 'recharts';
import { HOOKED_DATA } from '../../constants';

const HookedChart: React.FC = () => {
  return (
    <div className="w-full h-[350px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800">
      <h3 className="text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">"Hooked" 에피소드 지수 (Retention by Episode)</h3>
      <p className="text-xs text-gray-500 mb-6">해당 에피소드 도달 시 시즌 완주 확률 (Completion Probability)</p>
      
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={HOOKED_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#666" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            dy={10}
          />
          <YAxis 
            stroke="#666" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
            unit="%"
            domain={[0, 100]}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
            itemStyle={{ color: '#fff' }}
            formatter={(value: number) => [`${value}%`, '완주 확률']}
          />
          
          {/* Reference Line for the Hook Point */}
          <ReferenceLine x="3화" stroke="#fbbf24" strokeDasharray="3 3">
             <Label value="몰입 지점 (70%)" position="top" fill="#fbbf24" fontSize={11} offset={10} />
          </ReferenceLine>

          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#e50914" 
            strokeWidth={3}
            dot={{ r: 4, strokeWidth: 0, fill: '#e50914' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HookedChart;

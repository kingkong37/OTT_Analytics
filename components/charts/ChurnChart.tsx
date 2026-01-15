import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label
} from 'recharts';
import { CHURN_CLIFF_DATA } from '../../constants';

const ChurnChart: React.FC = () => {
  return (
    <div className="w-full h-[400px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800">
      <h3 className="text-gray-400 text-sm font-medium mb-6 uppercase tracking-wider">"14일 절벽": 비활동 리스크</h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={CHURN_CLIFF_DATA}>
          <defs>
            <linearGradient id="colorChurn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#e50914" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#e50914" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} dy={10} />
          <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
          />
          <ReferenceLine x="14일차 (절벽)" stroke="white" strokeDasharray="3 3">
             <Label value="위험 구간" position="top" fill="white" fontSize={10} />
          </ReferenceLine>
          <Area
            type="monotone"
            dataKey="value"
            stroke="#e50914"
            fillOpacity={1}
            fill="url(#colorChurn)"
            name="이탈 확률 %"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChurnChart;
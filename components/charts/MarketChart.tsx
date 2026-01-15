import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { MARKET_GROWTH_DATA } from '../../constants';

const MarketChart: React.FC = () => {
  return (
    <div className="w-full h-[400px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800">
      <h3 className="text-gray-400 text-sm font-medium mb-6 uppercase tracking-wider">시장 성장 지수 (2015-2025)</h3>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={MARKET_GROWTH_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} dy={10} />
          <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
          <Tooltip
            contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
            itemStyle={{ color: '#fff' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Line
            type="monotone"
            dataKey="value"
            name="넷플릭스 성장률"
            stroke="#e50914"
            strokeWidth={3}
            dot={{ r: 4, fill: '#e50914', strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="value2"
            name="경쟁사 (디즈니/아마존)"
            stroke="#555"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ r: 3, fill: '#555', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;
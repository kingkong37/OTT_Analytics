
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList
} from 'recharts';
import { CONVERSION_FUNNEL_DATA } from '../../constants';

const ConversionFunnelChart: React.FC = () => {
  return (
    <div className="w-full h-[350px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800">
      <h3 className="text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">콘텐츠 전환 깔때기 (Content Conversion Funnel)</h3>
      <p className="text-xs text-gray-500 mb-6">노출에서 완주(Binge)까지의 유저 잔존율</p>
      
      <ResponsiveContainer width="100%" height="80%">
        <BarChart
          layout="vertical"
          data={CONVERSION_FUNNEL_DATA}
          margin={{ top: 5, right: 50, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
          <XAxis type="number" hide />
          <YAxis 
            dataKey="stage" 
            type="category" 
            width={120} 
            tick={{ fill: '#9ca3af', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'transparent' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-[#141414] border border-gray-700 p-2 rounded shadow-xl">
                    <p className="text-white font-bold text-sm">{data.stage}</p>
                    <p className="text-gray-400 text-xs">유저 수: {data.users.toLocaleString()}</p>
                    <p className="text-green-400 text-xs">전 단계 대비: {data.conversion}%</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="users" radius={[0, 4, 4, 0]} barSize={32} background={{ fill: '#333', opacity: 0.2, radius: [0,4,4,0] }}>
             {CONVERSION_FUNNEL_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
             ))}
             <LabelList 
                dataKey="conversion" 
                position="right" 
                fill="#fff" 
                fontSize={12} 
                fontWeight="bold"
                formatter={(val: number) => `${val}%`} 
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ConversionFunnelChart;

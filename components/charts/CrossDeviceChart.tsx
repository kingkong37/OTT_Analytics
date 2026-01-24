
import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { CROSS_DEVICE_DATA } from '../../constants';

const CrossDeviceChart: React.FC = () => {
  return (
    <div className="w-full h-[350px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800">
      <h3 className="text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">디바이스 크로스오버 (Cross-Device Journey)</h3>
      <p className="text-xs text-gray-500 mb-6">시간대별 디바이스 트래픽 점유율 (Mobile vs TV)</p>
      
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={CROSS_DEVICE_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorMobile" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorTV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#e50914" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#e50914" stopOpacity={0}/>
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
          />
          <YAxis 
            stroke="#666" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
            itemStyle={{ fontSize: '12px' }}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          
          <Area 
            type="monotone" 
            dataKey="value" 
            name="모바일 (출퇴근/침대)" 
            stroke="#3b82f6" 
            fillOpacity={1} 
            fill="url(#colorMobile)" 
            stackId="1"
          />
          <Area 
            type="monotone" 
            dataKey="value2" 
            name="TV (거실/저녁)" 
            stroke="#e50914" 
            fillOpacity={1} 
            fill="url(#colorTV)" 
            stackId="1"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CrossDeviceChart;

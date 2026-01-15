import React, { useState, useEffect } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import { GENRE_DIVERSITY_DATA } from '../../constants';

const ContentRadar: React.FC = () => {
  const [outerRadius, setOuterRadius] = useState<string | number>('75%');

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      // Adjust radius based on screen width to prevent label cutoff
      // Smaller screens need more margin for the labels (e.g. "로컬 (K-콘텐츠)")
      if (width < 640) { // Mobile
        setOuterRadius('55%');
      } else if (width < 1024) { // Tablet
        setOuterRadius('65%');
      } else { // Desktop
        setOuterRadius('75%');
      }
    };

    // Initial calculation
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="w-full h-[400px] bg-[#1f1f1f] p-4 rounded-xl border border-gray-800 flex flex-col items-center justify-center">
      <h3 className="w-full text-left text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">콘텐츠 다양성 매트릭스</h3>
      <ResponsiveContainer width="100%" height="90%">
        <RadarChart cx="50%" cy="50%" outerRadius={outerRadius} data={GENRE_DIVERSITY_DATA}>
          <PolarGrid gridType="polygon" stroke="#333" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#999', fontSize: 11 }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="넷플릭스"
            dataKey="A"
            stroke="#e50914"
            strokeWidth={3}
            fill="#e50914"
            fillOpacity={0.4}
          />
          <Radar
            name="기타 경쟁사"
            dataKey="B"
            stroke="#666"
            strokeWidth={2}
            fill="#666"
            fillOpacity={0.1}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          <Tooltip 
             contentStyle={{ backgroundColor: '#141414', borderColor: '#333', color: '#fff' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ContentRadar;
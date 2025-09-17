import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const RadarAnalysis = ({ radarData }) => {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={radarData}>
          <PolarGrid stroke="#374151" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 100]} 
            tick={{ fill: '#9ca3af', fontSize: 10 }} 
            axisLine={false}
            tickCount={6}
          />
          <Radar
            name="Analysis"
            dataKey="A"
            stroke="#00d4ff"
            fill="#00d4ff"
            fillOpacity={0.3}
            strokeWidth={3}
            dot={{ fill: '#00d4ff', strokeWidth: 2, r: 4 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarAnalysis;

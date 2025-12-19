import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ResultGaugeProps {
  score: number; // 0-100
}

export const ResultGauge: React.FC<ResultGaugeProps> = ({ score }) => {
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ];

  let color = '#22c55e'; // Green
  if (score > 30) color = '#f59e0b'; // Orange
  if (score > 70) color = '#ef4444'; // Red

  return (
    <div className="relative h-48 w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            <Cell key="cell-0" fill={color} stroke="none" />
            <Cell key="cell-1" fill="#1e293b" stroke="none" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-0 text-center mt-2">
        <p className="text-3xl font-bold text-white">{score}/100</p>
        <p className="text-xs text-slate-400 uppercase tracking-wider">Risk Score</p>
      </div>
    </div>
  );
};
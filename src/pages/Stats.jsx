import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const Stats = () => {
  const activities = JSON.parse(localStorage.getItem('timeline')) || [];

  const data = [
    { name: 'Call', value: activities.filter(a => a.type === 'Call').length },
    { name: 'Text', value: activities.filter(a => a.type === 'Text').length },
    { name: 'Video', value: activities.filter(a => a.type === 'Video').length },
  ].filter(item => item.value > 0);

  const COLORS = ['#1a4731', '#f59e0b', '#10b981'];

  return (
    <div className=" container mx-auto py-16  ">
      <h1 className="text-4xl font-bold mb-12 text-gray-800">Friendship Analytics</h1>

      <div className="bg-white p-15   rounded-xl border border-gray-100 shadow-sm h-125">
        <h3 className="text-xl font-semibold text-gray-600 mb-8">By Interaction Type</h3>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={100}
                outerRadius={150}
                paddingAngle={8}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">Add some interactions to see the chart!</div>
        )}
      </div>
    </div>
  );
};

export default Stats;

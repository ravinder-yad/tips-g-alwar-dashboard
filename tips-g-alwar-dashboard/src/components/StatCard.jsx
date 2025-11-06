// src/components/StatCard.jsx
import React from 'react';
import { TrendingUp } from 'lucide-react';

const StatCard = ({ icon: Icon, value, label, updateInfo, trend }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mt-4">{value}</h3>
      <p className="text-gray-600 font-medium">{label}</p>
      
      <div className="flex items-center mt-4 text-sm text-green-600">
        <TrendingUp className="w-4 h-4 mr-1" />
        <span>{updateInfo}</span>
      </div>
    </div>
  );
};

export default StatCard;
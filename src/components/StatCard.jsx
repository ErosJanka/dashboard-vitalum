import React from 'react';

// Componente reutilizável para exibir as estatísticas
const StatCard = ({ title, value, colorClass }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg w-full transition duration-300 hover:shadow-xl hover:-translate-y-1">
      <h3 className="text-gray-500 font-medium mb-2 text-sm uppercase tracking-wider">{title}</h3>
      <p className={`text-4xl font-bold ${colorClass || 'text-gray-900'}`}>{value}</p>
    </div>
  );
};

export default StatCard;
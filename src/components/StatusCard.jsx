import React from 'react';

const StatusCard = ({ status, count, }) => {
  const colorClass = {
    Leve: 'text-green-600 border-green-400 bg-green-50',
    Observação: 'text-yellow-600 border-yellow-400 bg-yellow-50',
    Grave: 'text-red-600 border-red-400 bg-red-50',
  }[status] || 'text-gray-600 border-gray-400 bg-gray-50';

  return (
    <div className={`flex items-center justify-between p-4 rounded-lg shadow-md border-l-4 ${colorClass}`}>
      <span className="text-lg font-medium">{status}</span>
      <span className="text-3xl font-bold">{count}</span>
    </div>
  );
};

export default StatusCard;
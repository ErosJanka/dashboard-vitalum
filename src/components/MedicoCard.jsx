import React from 'react';
import { MdBedtime, MdWbSunny } from 'react-icons/md';

const MedicoCard = ({ medico, onVerPacientes }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg transition duration-300 hover:shadow-xl border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{medico.nome}</h3>
      <p className="text-gray-600 text-sm mb-1">
        <span className="font-medium">Especialidade:</span> {medico.especialidade}
      </p>
      <p className="text-gray-600 text-sm mb-4">
        <span className="font-medium">Pacientes:</span> {medico.pacientes}
      </p>

      <div className="flex items-center space-x-4 mb-5">
        {medico.plantao === 'noturno' ? (
          <span className="flex items-center text-gray-700 bg-gray-100 px-3 py-1 rounded-full text-xs font-medium">
            <MdBedtime className="text-lg mr-1 text-purple-600" /> Plantão Noturno
          </span>
        ) : (
          <span className="flex items-center text-gray-700 bg-gray-100 px-3 py-1 rounded-full text-xs font-medium">
            <MdWbSunny className="text-lg mr-1 text-yellow-500" /> Plantão Diurno
          </span>
        )}
      </div>

      <button 
        onClick={onVerPacientes}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200 text-lg font-medium"
      >
        Ver Pacientes
      </button>
    </div>
  );
};

export default MedicoCard;
import React from 'react';
import { 
  MdPerson, 
  MdCake, 
  MdWc, 
  MdFingerprint, 
  MdAssignment, 
  MdLocalHospital, 
  MdOutlineHealthAndSafety, 
  MdEdit,
  MdClose
} from 'react-icons/md';

const DetailItem = ({ icon, label, value }) => (
  <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
    <dt className="text-sm font-medium text-gray-500 flex items-center">
      {React.createElement(icon, { className: "mr-2 text-gray-400" })}
      {label}
    </dt>
    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-semibold">{value || 'Não informado'}</dd>
  </div>
);

const PacienteDetailsModal = ({ paciente, onClose, onEdit }) => {
  if (!paciente) return null;

  const getBadgeClass = (estado) => {
    switch (estado) {
      case 'Leve': return 'bg-green-100 text-green-800';
      case 'Observação': return 'bg-yellow-100 text-yellow-800';
      case 'Grave': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full transform transition-all animate-fade-in-down">
        <div className="flex justify-between items-center p-5 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-800">Detalhes do Paciente</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <MdClose size={24} />
          </button>
        </div>

        <div className="p-6">
          <dl className="divide-y divide-gray-200">
            <DetailItem icon={MdPerson} label="Nome Completo" value={paciente.nome} />
            <DetailItem icon={MdAssignment} label="Nº da Ficha" value={paciente.ficha} />
            <DetailItem icon={MdCake} label="Idade" value={`${paciente.idade} anos`} />
            <DetailItem icon={MdWc} label="Sexo" value={paciente.sexo?.charAt(0).toUpperCase() + paciente.sexo?.slice(1)} />
            <DetailItem icon={MdFingerprint} label={`Nº ${paciente.documentoTipo?.toUpperCase()}`} value={paciente.documentoNumero} />
            <DetailItem icon={MdLocalHospital} label="Médico Responsável" value={paciente.medicoResponsavel} />
            <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <MdOutlineHealthAndSafety className="mr-2 text-gray-400" />
                Estado de Saúde
              </dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeClass(paciente.estadoSaude)}`}>
                  {paciente.estadoSaude}
                </span>
              </dd>
            </div>
            <DetailItem icon={MdAssignment} label="Observações" value={paciente.observacoes} />
          </dl>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3 rounded-b-2xl">
          <button onClick={onEdit} className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-md">
            <MdEdit className="mr-2" /> Editar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PacienteDetailsModal;
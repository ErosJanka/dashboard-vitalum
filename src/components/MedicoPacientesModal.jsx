import React from 'react';
import { MdClose, MdPerson, MdLocalHospital } from 'react-icons/md';

// Função auxiliar para classes de badge (para reutilização)
const getBadgeClass = (estado) => {
    switch (estado) {
        case 'Leve': return 'bg-green-100 text-green-800';
        case 'Observação': return 'bg-yellow-100 text-yellow-800';
        case 'Grave': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const MedicoPacientesModal = ({ medico, pacientes, onClose }) => {
    if (!medico) return null;

    // Filtra a lista completa de pacientes
    const pacientesFiltrados = pacientes.filter(
        p => p.medicoResponsavel && p.medicoResponsavel.startsWith(medico.nome)
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-[60] flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all duration-300 animate-fade-in-down">
                
                <div className="flex justify-between items-start border-b pb-3 mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                        <MdLocalHospital className="mr-2 text-blue-600" />
                        Pacientes de {medico.nome}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-3xl ml-4">
                        <MdClose />
                    </button>
                </div>

                <div className="overflow-y-auto">
                    {pacientesFiltrados.length > 0 ? (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50 sticky top-0">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Idade</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ficha N°</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {pacientesFiltrados.map((paciente) => (
                                    <tr key={paciente.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 flex items-center">
                                            <MdPerson className="mr-2 text-blue-400" />{paciente.nome}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{paciente.idade}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeClass(paciente.estadoSaude)}`}>
                                                {paciente.estadoSaude}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{paciente.ficha}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="p-5 text-center text-gray-500 italic bg-gray-50 rounded-md">
                            Este médico não possui pacientes sob sua responsabilidade no momento.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MedicoPacientesModal;
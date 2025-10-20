import React, { useState, useEffect } from 'react';
import StatusCard from '../components/StatusCard';
import CadastroPacienteForm from '../components/CadastroPacienteForm'; 
import PacienteDetailsModal from '../components/PacienteDetailsModal';
import { MdPersonAddAlt1 } from 'react-icons/md'; 

// Chave para o localStorage
const STORAGE_KEY = 'pacientesHospitalPlus';

// Dados iniciais de exemplo
const initialData = [
    { id: 1, ficha: '001', nome: 'Maria Alves', idade: 34, estado: 'Leve', medicoResponsavel: 'Dr. Marcos Almeida (Cardiologia)', sexo: 'feminino', documentoTipo: 'cpf', documentoNumero: '123' },
    { id: 2, ficha: '002', nome: 'Lucas Pereira', idade: 42, estado: 'Grave', medicoResponsavel: 'Dr. João Pereira (Neurologia)', sexo: 'masculino', documentoTipo: 'cpf', documentoNumero: '456' },
    { id: 3, ficha: '003', nome: 'Camila Torres', idade: 29, estado: 'Observação', medicoResponsavel: 'Dra. Ana Costa (Pediatria)', sexo: 'feminino', documentoTipo: 'rg', documentoNumero: '789' },
    { id: 4, ficha: '004', nome: 'Roberto Santos', idade: 58, estado: 'Grave', medicoResponsavel: 'Dra. Marina Lopes (Clínica Geral)', sexo: 'masculino', documentoTipo: 'cpf', documentoNumero: '321' },
    { id: 5, ficha: '005', nome: 'Fernanda Lima', idade: 25, estado: 'Leve', medicoResponsavel: 'Dr. Marcos Almeida (Cardiologia)', sexo: 'feminino', documentoTipo: 'rg', documentoNumero: '654' },
    { id: 6, ficha: '006', nome: 'Pedro Henrique', idade: 67, estado: 'Observação', medicoResponsavel: 'Dra. Ana Costa (Pediatria)', sexo: 'masculino', documentoTipo: 'cpf', documentoNumero: '987' },
    { id: 7, ficha: '007', nome: 'Amanda Costa', idade: 19, estado: 'Leve', medicoResponsavel: 'Dra. Marina Lopes (Clínica Geral)', sexo: 'feminino', documentoTipo: 'rg', documentoNumero: '147' },
    { id: 8, ficha: '008', nome: 'Ricardo Almeida', idade: 45, estado: 'Grave', medicoResponsavel: 'Dr. João Pereira (Neurologia)', sexo: 'masculino', documentoTipo: 'cpf', documentoNumero: '258' },
    { id: 9, ficha: '009', nome: 'Beatriz Nunes', idade: 31, estado: 'Observação', medicoResponsavel: 'Dra. Marina Lopes (Clínica Geral)', sexo: 'feminino', documentoTipo: 'rg', documentoNumero: '369' },
    { id: 10, ficha: '010', nome: 'Gabriel Oliveira', idade: 52, estado: 'Leve', medicoResponsavel: 'Dr. Marcos Almeida (Cardiologia)', sexo: 'masculino', documentoTipo: 'cpf', documentoNumero: '741' },
    { id: 11, ficha: '011', nome: 'Isabela Rocha', idade: 38, estado: 'Grave', medicoResponsavel: 'Dr. João Pereira (Neurologia)', sexo: 'feminino', documentoTipo: 'rg', documentoNumero: '852' },
    { id: 12, ficha: '012', nome: 'Marcos Vinicius', idade: 23, estado: 'Leve', medicoResponsavel: 'Dra. Ana Costa (Pediatria)', sexo: 'masculino', documentoTipo: 'cpf', documentoNumero: '963' },
    { id: 13, ficha: '013', nome: 'Tatiane Moreira', idade: 61, estado: 'Observação', medicoResponsavel: 'Dra. Marina Lopes (Clínica Geral)', sexo: 'feminino', documentoTipo: 'rg', documentoNumero: '159' },
    { id: 14, ficha: '014', nome: 'Felipe Duarte', idade: 47, estado: 'Grave', medicoResponsavel: 'Dr. João Pereira (Neurologia)', sexo: 'masculino', documentoTipo: 'cpf', documentoNumero: '357' },
    { id: 15, ficha: '015', nome: 'Carolina Mendes', idade: 28, estado: 'Leve', medicoResponsavel: 'Dra. Ana Costa (Pediatria)', sexo: 'feminino', documentoTipo: 'rg', documentoNumero: '486' }
];

// FUNÇÃO NORMALIZADA (AGORA VERIFICA E CORRIGE INCONSISTÊNCIAS)
const getPacientesFromStorage = () => {
    let dataFromStorage = null;
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            dataFromStorage = JSON.parse(data);
        }
    } catch (error) {
        console.error("Erro ao ler localStorage:", error);
    }
    
    // Lista base: se houver dados no storage, use-os. Caso contrário, use os dados iniciais.
    const pacientes = dataFromStorage && dataFromStorage.length > 0 ? dataFromStorage : initialData;

    // NORMALIZAÇÃO: Garante que todos os objetos usem o campo 'estadoSaude'
    return pacientes.map(paciente => ({
        ...paciente,
        // Se 'estadoSaude' existir, usa ele. Se não, verifica se 'estado' existe e usa.
        // Isso corrige objetos antigos ou inconsistentes.
        estadoSaude: paciente.estadoSaude || paciente.estado || 'Leve',
        // Remove a propriedade antiga para limpar o objeto (opcional, mas bom)
        estado: undefined 
    }));
};

const Pacientes = () => {
    const [pacientesData, setPacientesData] = useState(getPacientesFromStorage);
    const [showForm, setShowForm] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [selectedPaciente, setSelectedPaciente] = useState(null);
    const [pacienteToEdit, setPacienteToEdit] = useState(null);

    // Efeito para salvar no localStorage
    useEffect(() => {
        // Ao salvar, garantimos que apenas o campo 'estadoSaude' seja persistido.
        const dadosParaSalvar = pacientesData.map(p => {
             const { estado: _estado, ...rest } = p; // Renomeia a variável não utilizada para o linter ignorar
             return rest;
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosParaSalvar));
    }, [pacientesData]);

    // O restante do componente permanece o mesmo, pois agora confia no campo 'estadoSaude'
    // ...

    // Calcula contagens para os cards (usa estadoSaude, que agora é garantido)
    const statusCounts = pacientesData.reduce((acc, paciente) => {
        acc[paciente.estadoSaude] = (acc[paciente.estadoSaude] || 0) + 1; 
        return acc;
    }, {});

    const statusList = [
        { status: 'Leve', count: statusCounts['Leve'] || 0 },
        { status: 'Observação', count: statusCounts['Observação'] || 0 },
        { status: 'Grave', count: statusCounts['Grave'] || 0 },
    ];
    
    // Função auxiliar para classes de badge
    const getBadgeClass = (estado) => {
        switch (estado) {
            case 'Leve':
                return 'bg-green-100 text-green-800';
            case 'Observação':
                return 'bg-yellow-100 text-yellow-800';
            case 'Grave':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    // Função unificada para salvar (adicionar ou atualizar)
    const handleSavePaciente = (pacienteData, isEditing) => {
        if (isEditing) {
            // Lógica de atualização
            const birthDate = new Date(pacienteData.nascimento);
            const ageDifMs = Date.now() - birthDate.getTime();
            const ageDate = new Date(ageDifMs);
            const idade = Math.abs(ageDate.getUTCFullYear() - 1970);

            const updatedPaciente = { ...pacienteData, idade };

            setPacientesData(prevData => 
                prevData.map(p => p.id === updatedPaciente.id ? updatedPaciente : p)
            );
            alert(`Dados do paciente ${pacienteData.nome} atualizados com sucesso!`);
        } else {
            // Lógica para adicionar novo paciente
            const maxId = pacientesData.length > 0 ? Math.max(...pacientesData.map(p => p.id)) : 0;
            const novoId = maxId + 1;
            const novaFicha = String(novoId).padStart(3, '0');

            const birthDate = new Date(pacienteData.nascimento);
            const ageDifMs = Date.now() - birthDate.getTime();
            const ageDate = new Date(ageDifMs);
            const idade = Math.abs(ageDate.getUTCFullYear() - 1970);

            const novoPaciente = { 
                ...pacienteData, 
                id: novoId, 
                ficha: novaFicha, 
                idade: idade 
            };

            setPacientesData(prevData => [...prevData, novoPaciente]);
            alert(`Paciente ${pacienteData.nome} cadastrado com sucesso!`);
        }

        setShowForm(false);
        setPacienteToEdit(null);
    };

    // Funções para controlar os modais
    const handleOpenDetails = (paciente) => {
        setSelectedPaciente(paciente);
        setShowDetails(true);
    };

    const handleCloseDetails = () => {
        setShowDetails(false);
        setSelectedPaciente(null);
    };

    const handleOpenEdit = (paciente) => {
        handleCloseDetails();
        setPacienteToEdit(paciente);
        setShowForm(true);
    };

    const handleOpenCreate = () => {
        setPacienteToEdit(null);
        setShowForm(true);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setPacienteToEdit(null);
    };

    return (
        <div className="flex-1 p-8 bg-gray-100 min-h-screen">
            
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Pacientes</h1>
                
                <button
                    onClick={handleOpenCreate}
                    className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-md"
                >
                    <MdPersonAddAlt1 className="mr-2 text-xl" />
                    + Novo Paciente
                </button>
            </header>
            
            {/* Cards de Resumo */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                {statusList.map((item) => (
                    <StatusCard 
                        key={item.status}
                        status={item.status}
                        count={item.count}
                    />
                ))}
            </div>

            {/* Modal de Cadastro */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="relative max-h-full overflow-y-auto">
                        <CadastroPacienteForm
                            onSave={handleSavePaciente}
                            pacienteToEdit={pacienteToEdit}
                        /> 
                        <button 
                            onClick={handleCloseForm} 
                            className="absolute top-4 right-4 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold"
                            title="Fechar"
                        >
                            &times;
                        </button>
                    </div>
                </div>
            )}

            {/* Modal de Detalhes */}
            {showDetails && (
                <PacienteDetailsModal 
                    paciente={selectedPaciente}
                    onClose={handleCloseDetails}
                    onEdit={() => handleOpenEdit(selectedPaciente)}
                />
            )}

            {/* Tabela de Pacientes */}
            <div className="bg-white p-6 rounded-xl shadow-lg overflow-x-auto">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Lista de Internados</h2>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Idade</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Médico Responsável</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {pacientesData.length > 0 ? (
                            pacientesData.map((paciente) => (
                                <tr key={paciente.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {paciente.nome}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {paciente.idade}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-3 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeClass(paciente.estadoSaude)}`}>
                                            {paciente.estadoSaude}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {paciente.medicoResponsavel} 
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button 
                                            onClick={() => handleOpenDetails(paciente)}
                                            className="text-blue-600 hover:text-blue-900 bg-blue-100 px-3 py-1 rounded-md text-sm"
                                        >
                                            Ver Detalhes
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500 italic">Nenhum paciente cadastrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
        </div>
    );
};

export default Pacientes;
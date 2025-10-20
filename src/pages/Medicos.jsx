import React, { useState, useEffect } from 'react';
import MedicoCard from '../components/MedicoCard';
import CadastroMedicoForm from '../components/CadastroMedicoForm'; 
import MedicoPacientesModal from '../components/MedicoPacientesModal';

// Função auxiliar para carregar e processar os dados
const getMedicosFromStorage = () => {
    const medicosData = localStorage.getItem('medicosHospitalPlus');
    const pacientesData = localStorage.getItem('pacientesHospitalPlus');
    
    const initialData = [
        { id: 1, nome: 'Marcos Almeida', especialidade: 'Cardiologia', pacientes: 5, plantao: 'noturno', sexo: 'masculino' },
        { id: 2, nome: 'Ana Costa', especialidade: 'Pediatria', pacientes: 8, plantao: 'diurno', sexo: 'feminino' },
        { id: 3, nome: 'João Pereira', especialidade: 'Neurologia', pacientes: 3, plantao: 'noturno', sexo: 'masculino' },
        { id: 4, nome: 'Marina Lopes', especialidade: 'Clínica Geral', pacientes: 10, plantao: 'diurno', sexo: 'feminino' },
    ];
    
    const medicos = medicosData ? JSON.parse(medicosData) : initialData;
    const pacientes = pacientesData ? JSON.parse(pacientesData) : [];

    // Processa a lista de médicos para adicionar prefixo e contar pacientes reais
    return medicos.map(medico => {
        const nomeSemPrefixo = medico.nome.replace(/^(Dr\.|Dra\.)\s*/, '');
        const prefixo = medico.sexo === 'feminino' ? 'Dra.' : 'Dr.';
        const nomeCompleto = `${prefixo} ${nomeSemPrefixo}`;

        // Conta quantos pacientes estão associados a este médico
        const contagemPacientes = pacientes.filter(
            p => p.medicoResponsavel && p.medicoResponsavel.startsWith(nomeCompleto)
        ).length;

        return { 
            ...medico, 
            nome: nomeCompleto,
            pacientes: contagemPacientes // Atualiza com a contagem real
        };
    });
};

const Medicos = () => {
    const [medicosCadastrados, setMedicosCadastrados] = useState(getMedicosFromStorage);
    const [showForm, setShowForm] = useState(false);
    const [pacientesData, setPacientesData] = useState([]);
    const [medicoSelecionado, setMedicoSelecionado] = useState(null);


    // Salva no localStorage sempre que o estado é atualizado
    useEffect(() => {
        // Remove o prefixo antes de salvar para manter os dados "crus" no storage
        const dadosParaSalvar = medicosCadastrados.map(medico => ({
             ...medico,
             nome: medico.nome.replace(/^(Dr\.|Dra\.)\s*/, '')
        }));
        
        localStorage.setItem('medicosHospitalPlus', JSON.stringify(dadosParaSalvar));
    }, [medicosCadastrados]);

    // Carrega os dados dos pacientes quando o componente monta
    useEffect(() => {
        const data = localStorage.getItem('pacientesHospitalPlus');
        setPacientesData(data ? JSON.parse(data) : []);
    }, []);

    // FUNÇÃO QUE ATUALIZA O ESTADO E CAUSA A RE-RENDERIZAÇÃO
    const handleAddMedico = (novoMedico) => {
        const novoId = medicosCadastrados.length > 0 
            ? Math.max(...medicosCadastrados.map(m => m.id)) + 1 
            : 1;
            
        const prefixo = novoMedico.sexo === 'feminino' ? 'Dra.' : 'Dr.';
        const nomeCompleto = `${prefixo} ${novoMedico.nome}`;
        
        const medicoComId = { 
            ...novoMedico, 
            id: novoId, 
            pacientes: 0, // Um novo médico começa com 0 pacientes
            nome: nomeCompleto
        }; 

        setMedicosCadastrados(prevMedicos => [...prevMedicos, medicoComId]);

        // Fecha o modal e dá um feedback
        setShowForm(false);
        alert(`Médico(a) ${novoMedico.nome} cadastrado(a) com sucesso!`);
    };

    // Função para abrir o modal de pacientes
    const handleVerPacientes = (medico) => {
        setMedicoSelecionado(medico);
    };

    return (
        <div className="flex-1 p-8 bg-gray-100 min-h-screen">
            
            {/* Cabeçalho Superior */}
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Médicos Cadastrados ({medicosCadastrados.length})</h1>
            </header>
            
            {/* Botão para Abrir o Formulário */}
            <div className="mb-8">
                <button 
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition duration-150 flex items-center shadow-md"
                >
                    <span className="text-xl mr-2">+</span> Novo Cadastro
                </button>
            </div>

            {/* Modal/Overlay do Formulário */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="relative">
                        <CadastroMedicoForm 
                            onCadastroSucesso={handleAddMedico} 
                        /> 
                        
                        {/* Botão de Fechar o Modal */}
                        <button 
                            onClick={() => setShowForm(false)} 
                            className="absolute top-4 right-4 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold"
                            title="Fechar"
                        >
                            &times;
                        </button>
                    </div>
                </div>
            )}

            {/* Modal para exibir os pacientes de um médico */}
            {medicoSelecionado && (
                <MedicoPacientesModal
                    medico={medicoSelecionado}
                    pacientes={pacientesData}
                    onClose={() => setMedicoSelecionado(null)}
                />
            )}
            
            {/* Grid para os Cards dos Médicos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {medicosCadastrados.length > 0 ? (
                    medicosCadastrados.map((medico) => (
                        <MedicoCard 
                            key={medico.id} 
                            medico={medico} 
                            onVerPacientes={() => handleVerPacientes(medico)} 
                        />
                    ))
                ) : (
                    <p className="text-gray-500 italic col-span-full">Nenhum médico cadastrado. Adicione um novo!</p>
                )}
            </div>

        </div>
    );
};

export default Medicos;
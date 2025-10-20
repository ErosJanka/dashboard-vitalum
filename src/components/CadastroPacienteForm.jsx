import React, { useState, useEffect } from 'react';
import { 
  MdPersonAddAlt1, 
  MdFingerprint, 
  MdCake, 
  MdLocalHospital,
  MdAssignment,
  MdOutlineHealthAndSafety,
} from 'react-icons/md';

// Função pra pegar os médicos do localStorage
const pegarMedicosDoStorage = () => {
  const dados = localStorage.getItem('medicosHospitalPlus');
  
  // Lista de médicos padrão se não tiver nada salvo
  const medicosIniciais = [
    { nome: 'Dr. Marcos Almeida', especialidade: 'Cardiologia' },
    { nome: 'Dra. Ana Costa', especialidade: 'Pediatria' },
    { nome: 'Dr. João Pereira', especialidade: 'Neurologia' },
    { nome: 'Dra. Marina Lopes', especialidade: 'Clínica General' },
  ];
  
  // Usa os dados salvos ou a lista inicial
  const medicos = dados ? JSON.parse(dados) : medicosIniciais;
  
  // Formata o nome dos médicos
  const medicosFormatados = medicos.map(medico => {
    const nomeSemTitulo = medico.nome.replace(/^(Dr\.|Dra\.)\s*/, '');
    const titulo = medico.sexo === 'feminino' ? 'Dra.' : 'Dr.';
    return `${titulo} ${nomeSemTitulo} (${medico.especialidade})`;
  });

  return medicosFormatados;
};

const estadosDeSaude = ['Leve', 'Observação', 'Grave'];

const CadastroPacienteForm = ({ onSave, pacienteParaEditar }) => {
  const [medicos, setMedicos] = useState([]);
  const editando = !!pacienteParaEditar;
  
  // Carrega os médicos quando o componente abre
  useEffect(() => {
    const listaMedicos = pegarMedicosDoStorage();
    setMedicos(listaMedicos);
  }, []);

  // Função pra formatar data pro input
  const formatarData = (dataString) => {
    if (!dataString) return '';
    const data = new Date(dataString);
    if (isNaN(data.getTime())) return '';
    return data.toISOString().split('T')[0];
  };

  const [formulario, setFormulario] = useState({
    ficha: '',
    nome: '',
    documentoTipo: 'cpf',
    documentoNumero: '',
    nascimento: '',
    sexo: 'feminino',
    estadoSaude: estadosDeSaude[0], 
    observacoes: '',
    medicoResponsavel: '',
  });
  
  // Preenche o formulário se estiver editando
  useEffect(() => {
    if (editando) {
      setFormulario({
        ...pacienteParaEditar,
        nascimento: formatarData(pacienteParaEditar.nascimento),
      });
    }
  }, [editando, pacienteParaEditar]);

  // Define o médico padrão quando carregar a lista
  useEffect(() => {
    if (medicos.length > 0 && formulario.medicoResponsavel === '') {
      setFormulario(prev => ({
        ...prev,
        medicoResponsavel: medicos[0]
      }));
    }
  }, [medicos]);

  const mudarCampo = (e) => {
    const nome = e.target.name;
    const valor = e.target.value;
    
    setFormulario(prev => ({
      ...prev,
      [nome]: valor
    }));
  };

  const enviarFormulario = (e) => {
    e.preventDefault();
    
    if (onSave) {
      onSave(formulario, editando);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl max-w-3xl mx-auto my-10 border border-blue-100">
      
      <div className="flex items-center mb-6 border-b pb-4 text-gray-800">
        <MdLocalHospital className={`text-4xl mr-3 ${editando ? 'text-blue-600' : 'text-green-600'}`} />
        <h2 className="text-2xl font-bold">
          {editando ? 'Editar Dados do Paciente' : 'Cadastrar Paciente'}
        </h2>
      </div>

      <form onSubmit={enviarFormulario} className="space-y-6">
        
        {/* Número da Ficha e Nome */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* N° da Ficha */}
          <div>
            <label className="block text-sm font-medium text-gray-700">N° da Ficha</label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <MdAssignment className="h-5 w-5" />
              </div>
              <input
                type="text"
                name="ficha"
                readOnly 
                value={editando ? formulario.ficha : "Gerado Automaticamente"}
                className="block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2.5 bg-gray-50 italic text-gray-500"
              />
            </div>
          </div>
          
          {/* Nome Completo */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Nome Completo</label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <MdPersonAddAlt1 className="h-5 w-5" />
              </div>
              <input
                type="text"
                name="nome"
                required
                value={formulario.nome}
                onChange={mudarCampo}
                className="block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2.5 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Maria da Silva"
              />
            </div>
          </div>
        </div>

        {/* Documento, Nascimento e Sexo */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {/* Tipo de Documento */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Tipo Doc.</label>
            <select
              name="documentoTipo"
              value={formulario.documentoTipo}
              onChange={mudarCampo}
              className="mt-1 block w-full sm:text-sm border-gray-300 rounded-md p-2.5 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="cpf">CPF</option>
              <option value="rg">RG</option>
            </select>
          </div>
          
          {/* Número do Documento */}
          <div className="sm:col-span-1">
            <label className="block text-sm font-medium text-gray-700">
              Nº {formulario.documentoTipo.toUpperCase()}
            </label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <MdFingerprint className="h-5 w-5" />
              </div>
              <input
                type="text"
                name="documentoNumero"
                required
                value={formulario.documentoNumero}
                onChange={mudarCampo}
                className="block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2.5 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Apenas números"
              />
            </div>
          </div>

          {/* Data de Nascimento */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Nascimento</label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <MdCake className="h-5 w-5" />
              </div>
              <input
                type="date"
                name="nascimento"
                required
                value={formulario.nascimento}
                onChange={mudarCampo}
                className="block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2.5 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          {/* Sexo */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Sexo</label>
            <div className="mt-1 flex space-x-4 h-full items-center">
              <label className="flex items-center text-sm font-medium text-gray-700">
                <input
                  type="radio"
                  name="sexo"
                  value="feminino"
                  checked={formulario.sexo === 'feminino'}
                  onChange={mudarCampo}
                  className="h-4 w-4 text-pink-500 border-gray-300 focus:ring-blue-500"
                />
                 Fem.
              </label>
              <label className="flex items-center text-sm font-medium text-gray-700">
                <input
                  type="radio"
                  name="sexo"
                  value="masculino"
                  checked={formulario.sexo === 'masculino'}
                  onChange={mudarCampo}
                  className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                 Masc.
              </label>
            </div>
          </div>
        </div>

        {/* Estado de Saúde e Médico */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Estado de Saúde */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Estado de Saúde</label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <MdOutlineHealthAndSafety className="h-5 w-5" />
              </div>
              <select
                name="estadoSaude"
                value={formulario.estadoSaude}
                onChange={mudarCampo}
                className="block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2.5 focus:ring-blue-500 focus:border-blue-500"
              >
                {estadosDeSaude.map(estado => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Médico Responsável */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Médico Responsável</label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <MdLocalHospital className="h-5 w-5" />
              </div>
              <select
                name="medicoResponsavel"
                value={formulario.medicoResponsavel}
                onChange={mudarCampo}
                className="block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2.5 focus:ring-blue-500 focus:border-blue-500"
              >
                {medicos.length === 0 ? (
                  <option value="" disabled>Carregando médicos...</option>
                ) : (
                  medicos.map(medico => (
                    <option key={medico} value={medico}>{medico}</option>
                  ))
                )}
              </select>
            </div>
          </div>
        </div>

        {/* Observações */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Observações</label>
          <div className="mt-1">
            <textarea
              name="observacoes"
              rows="3"
              value={formulario.observacoes}
              onChange={mudarCampo}
              className="block w-full sm:text-sm border-gray-300 rounded-md p-2.5 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Descreva os principais sintomas ou histórico relevante..."
            />
          </div>
        </div>

        {/* Botão */}
        <div className="pt-4">
          <button
            type="submit"
            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white transition duration-150 ${
              editando ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {editando ? 'Salvar Alterações' : 'Cadastrar Paciente'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CadastroPacienteForm;
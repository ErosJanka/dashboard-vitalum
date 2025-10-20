import React, { useState } from 'react';
import { 
  MdWc,
  MdPersonAddAlt1, 
  MdLocalHospital, 
  MdPhone, 
  MdAssignment, 
  MdMailOutline 
} from 'react-icons/md';

// Lista de especialidades
const especialidades = [
  'Cardiologia', 
  'Pediatria', 
  'Neurologia', 
  'Clínica Geral', 
  'Dermatologia', 
  'Ortopedia'
];

function CadastroMedicoForm({ onCadastroSucesso }) {
  // Estados separados - mais simples de entender
  const [nome, setNome] = useState('');
  const [crm, setCrm] = useState('');
  const [especialidade, setEspecialidade] = useState(especialidades[0]);
  const [telefone, setTelefone] = useState('');
  const [plantao, setPlantao] = useState('diurno');
  const [email, setEmail] = useState('');
  const [sexo, setSexo] = useState('masculino');

  // Função de submit mais direta
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Junta todos os dados
    const dadosMedico = {
      nome: nome,
      crm: crm,
      especialidade: especialidade,
      telefone: telefone,
      plantao: plantao,
      email: email,
      sexo: sexo
    };

    // Envia pro pai
    if (onCadastroSucesso) {
      onCadastroSucesso(dadosMedico); 
    }
    
    // Limpa tudo
    setNome('');
    setCrm('');
    setEspecialidade(especialidades[0]);
    setTelefone('');
    setPlantao('diurno');
    setEmail('');
    setSexo('masculino');
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl max-w-2xl mx-auto my-10 border border-blue-100">
      
      {/* Cabeçalho */}
      <div className="flex items-center mb-6 border-b pb-4">
        <MdPersonAddAlt1 className="text-4xl text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-800">Cadastrar Novo Médico</h2>
      </div>

      <form onSubmit={handleSubmit}>
        
        {/* Nome */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
          <div className="flex">
            <span className="bg-gray-100 border border-r-0 border-gray-300 px-3 py-2 rounded-l-lg text-gray-600 font-semibold">
              {sexo === 'feminino' ? 'Dra.' : 'Dr.'}
            </span>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              className="flex-1 border border-gray-300 p-2 rounded-r-lg focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ex: João da Silva"
            />
          </div>
        </div>
        
        {/* CRM e Especialidade */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          
          {/* CRM */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CRM</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <MdAssignment className="text-gray-400 text-lg" />
              </div>
              <input
                type="text"
                value={crm}
                onChange={(e) => setCrm(e.target.value)}
                required
                className="w-full border border-gray-300 p-2 pl-10 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="000000"
              />
            </div>
          </div>
          
          {/* Especialidade */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Especialidade</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <MdLocalHospital className="text-gray-400 text-lg" />
              </div>
              <select
                value={especialidade}
                onChange={(e) => setEspecialidade(e.target.value)}
                required
                className="w-full border border-gray-300 p-2 pl-10 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                {especialidades.map(esp => (
                  <option key={esp} value={esp}>{esp}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Telefone e Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          
          {/* Telefone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <MdPhone className="text-gray-400 text-lg" />
              </div>
              <input
                type="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                required
                className="w-full border border-gray-300 p-2 pl-10 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="(99) 99999-9999"
              />
            </div>
          </div>
          
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <MdMailOutline className="text-gray-400 text-lg" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 p-2 pl-10 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="exemplo@hospital.com"
              />
            </div>
          </div>
        </div>

        {/* Plantão e Sexo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          
          {/* Plantão */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Plantão</label>
            <div className="flex space-x-6">
              <div className="flex items-center">
                <input 
                  id="diurno" 
                  type="radio" 
                  value="diurno" 
                  checked={plantao === 'diurno'} 
                  onChange={(e) => setPlantao(e.target.value)} 
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="diurno" className="ml-2 text-sm text-gray-700">Diurno</label>
              </div>
              <div className="flex items-center">
                <input 
                  id="noturno" 
                  type="radio" 
                  value="noturno" 
                  checked={plantao === 'noturno'} 
                  onChange={(e) => setPlantao(e.target.value)} 
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="noturno" className="ml-2 text-sm text-gray-700">Noturno</label>
              </div>
            </div>
          </div>

          {/* Sexo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <MdWc className="inline mr-1" />
              Sexo
            </label>
            <div className="flex space-x-6">
              <div className="flex items-center">
                <input
                  id="masculino"
                  type="radio"
                  value="masculino"
                  checked={sexo === 'masculino'}
                  onChange={(e) => setSexo(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="masculino" className="ml-2 text-sm text-gray-700">Masculino</label>
              </div>
              <div className="flex items-center">
                <input
                  id="feminino"
                  type="radio"
                  value="feminino"
                  checked={sexo === 'feminino'}
                  onChange={(e) => setSexo(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="feminino" className="ml-2 text-sm text-gray-700">Feminino</label>
              </div>
            </div>
          </div>
        </div>

        {/* Botão */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
          >
            Cadastrar Médico
          </button>
        </div>
      </form>
    </div>
  );
}

export default CadastroMedicoForm;
import React, { useState, useEffect } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import StatCard from '../components/StatCard';
import useAuth from '../hooks/UseAuth';
import { MdPerson, MdAccessTime } from 'react-icons/md';

// Registra os componentes necessários do Chart.js para o gráfico de pizza
ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [stats, setStats] = useState([]);
  const [recentPacientes, setRecentPacientes] = useState([]);
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });

  useEffect(() => {
    // Busca os dados do localStorage
    const pacientesData = JSON.parse(localStorage.getItem('pacientesHospitalPlus')) || [];
    const medicosData = JSON.parse(localStorage.getItem('medicosHospitalPlus')) || [];

    // Calcula as estatísticas
    const totalPacientes = pacientesData.length;
    const totalMedicos = medicosData.length;
    const casosLeves = pacientesData.filter(p => p.estadoSaude === 'Leve').length;
    const emObservacao = pacientesData.filter(p => p.estadoSaude === 'Observação').length;
    const casosGraves = pacientesData.filter(p => p.estadoSaude === 'Grave').length;

    // Atualiza o estado com os dados reais
    setStats([
      { title: 'Total de Pacientes', value: totalPacientes, colorClass: 'text-blue-600' },
      { title: 'Total de Médicos', value: totalMedicos, colorClass: 'text-indigo-600' },
      { title: 'Casos Leves', value: casosLeves, colorClass: 'text-green-600' },
      { title: 'Em Observação', value: emObservacao, colorClass: 'text-yellow-600' },
      { title: 'Casos Graves', value: casosGraves, colorClass: 'text-red-600' },
    ]);

    // Prepara os dados para o gráfico de pizza
    setChartData({
      labels: ['Leve', 'Observação', 'Grave'],
      datasets: [
        {
          label: 'Distribuição de Casos',
          data: [casosLeves, emObservacao, casosGraves],
          backgroundColor: [
            'rgba(34, 197, 94, 0.7)',  // Verde para Leve
            'rgba(234, 179, 8, 0.7)',   // Amarelo para Observação
            'rgba(220, 38, 38, 0.7)',   // Vermelho para Grave
          ],
          borderColor: [
            'rgba(22, 163, 74, 1)',
            'rgba(202, 138, 4, 1)',
            'rgba(185, 28, 28, 1)',
          ],
          borderWidth: 1,
        },
      ],
    });

    // Pega os 5 pacientes mais recentes
    const sortedPacientes = [...pacientesData].sort((a, b) => b.id - a.id);
    setRecentPacientes(sortedPacientes.slice(0, 5));

  }, []); // O array vazio faz com que o efeito rode apenas uma vez, quando o componente monta

  return (
    <div className="flex-1 p-8 bg-gray-100 min-h-screen">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard Hospitalar</h1>
      </header>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat) => stat && (
          <StatCard key={stat.title} title={stat.title} value={stat.value} colorClass={stat.colorClass} />
        ))}
      </div>

      {/* Seção de Gráficos e Pacientes Recentes */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Gráfico de Pizza */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Distribuição de Casos</h2>
          {chartData.datasets.length > 0 && chartData.datasets[0].data.some(d => d > 0) ? (
            <div className="w-full h-64 mx-auto">
              <Pie 
                data={chartData} 
                options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }} 
              />
            </div>
          ) : (
            <p className="text-center text-gray-500 italic mt-10">Nenhum dado de paciente para exibir no gráfico.</p>
          )}
        </div>

        {/* Pacientes Recentes */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Pacientes Recentes</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b-2 border-gray-200">
                <tr>
                  <th className="pb-3 text-left text-sm font-semibold text-gray-500">Nome</th>
                  <th className="pb-3 text-left text-sm font-semibold text-gray-500">Médico Responsável</th>
                  <th className="pb-3 text-left text-sm font-semibold text-gray-500">Data de Entrada</th>
                </tr>
              </thead>
              <tbody>
                {recentPacientes.length > 0 ? (
                  recentPacientes.map(paciente => (
                    <tr key={paciente.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 font-medium text-gray-800 flex items-center">
                        <MdPerson className="mr-2 text-blue-400" /> {paciente.nome}
                      </td>
                      <td className="py-3 text-sm text-gray-600">{paciente.medicoResponsavel}</td>
                      <td className="py-3 text-sm text-gray-600 flex items-center">
                        <MdAccessTime className="mr-1" /> {new Date().toLocaleDateString()} {/* Data de exemplo */}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="py-10 text-center text-gray-500 italic">Nenhum paciente cadastrado recentemente.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
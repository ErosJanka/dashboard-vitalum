import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  MdDashboard,
  MdPeople,
  MdAssignment,
  MdExitToApp,
  MdMedicalServices,
  MdLocalHospital,
} from 'react-icons/md';
import useAuth from '../hooks/UseAuth'; 
import logoVitalum from '../assets/logo-vitalum.png';

const navOptions = [
  { name: 'Dashboard', icon: MdDashboard, href: '/home' },
  { name: 'Pacientes', icon: MdPeople, href: '/home/pacientes' }, // Exemplo de rota futura
  { name: 'Médicos', icon: MdMedicalServices, href: '/home/medicos' },
];

const Sidebar = () => {
  const { signout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // Hook para obter a localização atual
  
  const handleSignOut = () => {
    signout();
    navigate('/'); // Redireciona para a página de login após o logout
  };

  return (
    <div className="sticky top-0 flex flex-col h-screen w-64 bg-blue-600 text-white shadow-xl">
      <div className="flex items-center justify-center h-22 border-b border-blue-500/50 p-5">
        <img src={logoVitalum} alt="Logo Vitalum" className="h-20" />
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navOptions.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`
              flex items-center p-3 rounded-lg transition-colors duration-200 cursor-pointer
              ${
                location.pathname === item.href
                  ? 'bg-blue-700 shadow-md text-white font-semibold'
                  : 'hover:bg-blue-500/70 text-blue-100 hover:text-white'
              }
            `}
            aria-current={location.pathname === item.href ? 'page' : undefined}
          >
            <item.icon className="text-2xl mr-3" />
            <span className="text-lg">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-blue-500/50">
        <button
          onClick={handleSignOut}
          className="flex items-center p-3 w-full justify-center transition-colors duration-200 text-orange-300 hover:text-orange-200"
        >
          <MdExitToApp className="text-xl mr-2" />
          <span className="text-lg">Sair</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
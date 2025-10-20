
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const Home = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1">
        <Outlet /> {/* O conteúdo da rota (Dashboard) será renderizado aqui */}
      </main>
    </div>
  );
};

export default Home;
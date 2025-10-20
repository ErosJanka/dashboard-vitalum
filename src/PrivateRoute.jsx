import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuth from "./hooks/UseAuth";

const PrivateRoute = () => {
  const { signed, loading } = useAuth();

  if (loading) {
    // Enquanto verifica o token, exibe um loader ou simplesmente não renderiza nada
    return <div>Carregando...</div>;
  }

  // Após o loading, decide se renderiza o conteúdo ou redireciona
  return signed ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRoute;
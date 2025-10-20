import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'; // Importar o novo componente Dashboard
import Login from './pages/Login'
import SignUp from './pages/SignUp';
import PrivateRoute from './PrivateRoute';
import { AuthProvider } from './contexts/auth';
import Medicos from './pages/Medicos';
import Pacientes from './pages/Pacientes';

function App() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        {/* Rotas Públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
        {/* Rotas Privadas */}
        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<Home />}>
            {/* A rota /home agora renderiza o Dashboard como página inicial */}
            <Route index element={<Dashboard />} /> 
            <Route path="medicos" element={<Medicos />} />
            <Route path="pacientes" element={<Pacientes />} />
          </Route>
        </Route>
      </Routes>
    </Router>
    </AuthProvider>
  )
}

export default App
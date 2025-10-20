import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/UseAuth";

export default function Login() {
  const { signin } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [copiedField, setCopiedField] = useState(null); // Estado para feedback de cópia
  const [showInfoPopup, setShowInfoPopup] = useState(true); // Estado para controlar o pop-up
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const response = signin(email, senha);

    if (response.success) {
      navigate("/home");
    } else {
      setErro(response.message);
    }
  };

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000); // Reseta o estado após 2 segundos
    });
  };

  // Componente do Pop-up de informações
  const InfoPopup = () => (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center transform transition-all animate-fade-in-down">
        <h3 className="text-xl font-bold text-blue-700 mb-4">Acesso para Demonstração</h3>
        <p className="text-gray-600 mb-2">
          Para testar, copie as credenciais abaixo ou crie uma nova conta.
        </p>
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg my-5 text-left space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500">E-mail</p>
              <code className="text-gray-800 font-semibold">demo@teste.com</code>
            </div>
            <button onClick={() => handleCopy('demo@teste.com', 'email')} className={`text-xs font-semibold py-1 px-3 rounded-md transition-all ${copiedField === 'email' ? 'bg-green-500 text-white' : 'bg-blue-200 text-blue-800 hover:bg-blue-300'}`}>
              {copiedField === 'email' ? 'Copiado!' : 'Copiar'}
            </button>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500">Senha</p>
              <code className="text-gray-800 font-semibold">123456</code>
            </div>
            <button onClick={() => handleCopy('123456', 'senha')} className={`text-xs font-semibold py-1 px-3 rounded-md transition-all ${copiedField === 'senha' ? 'bg-green-500 text-white' : 'bg-blue-200 text-blue-800 hover:bg-blue-300'}`}>
              {copiedField === 'senha' ? 'Copiado!' : 'Copiar'}
            </button>
          </div>
        </div>
        <p className="text-gray-600 mb-6 text-sm">
          Se preferir, você pode <Link to="/signUp" className="text-blue-600 font-semibold hover:underline">criar uma nova conta</Link>.
        </p>
        <button
          onClick={() => setShowInfoPopup(false)}
          className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        >
          Entendi
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white">
      {showInfoPopup && <InfoPopup />}
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Login do Sistema
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => [setEmail(e.target.value), setErro("")]}
            className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => [setSenha(e.target.value), setErro("")]}
            className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Entrar
          </button>

          {erro && (
            <p className="text-red-500 text-center text-sm mt-2">{erro}</p>
          )}

          <p className="text-center text-sm text-gray-600">
            Não tem uma conta?{" "}
            <Link to="/signUp" className="text-blue-600 hover:underline">
              Cadastre-se
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

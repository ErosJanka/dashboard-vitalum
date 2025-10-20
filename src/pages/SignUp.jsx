import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/UseAuth";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const { signup } = useAuth();

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!email || !senha) { // Corrigido: usar || para verificação lógica
      setErro("Preencha todos os campos");
      return;
    }

    const res = signup(email, senha);

    if (!res.success) {
      setErro(res.message);
      return;
    }

    alert("Usuário cadastrado com sucesso!");
    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Crie sua Conta
        </h2>

        <form onSubmit={handleSignUp} className="flex flex-col gap-4">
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
            Cadastrar
          </button>
          {erro && <p className="text-red-500 text-center text-sm mt-2">{erro}</p>}
          <p className="text-center text-sm text-gray-600">Já tem uma conta? <Link to="/" className="text-blue-600 hover:underline">Faça login</Link></p>
        </form>
      </div>
    </div>
  );
}
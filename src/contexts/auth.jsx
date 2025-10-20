import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 1. Adicionar estado de loading


  const defaultUser = {
    email: "demo@teste.com",
    password: "123456",
  };

  // Verifica se o banco existe, senão cria com o usuário padrão
  const usersStorage = JSON.parse(localStorage.getItem("users_db"));
  if (!usersStorage || usersStorage.length === 0) {
    localStorage.setItem("users_db", JSON.stringify([defaultUser]));
  }


  useEffect(() => {
    const userToken = localStorage.getItem("user_token");
    const usersStorage = JSON.parse(localStorage.getItem("users_db"));

    if (userToken && usersStorage) {
      const hasUser = usersStorage.find(
        (u) => u.email === JSON.parse(userToken).email
      );

      if (hasUser) setUser(hasUser);
    }

    setLoading(false); // 2. Finalizar o loading após a verificação
  }, []);


  const signin = (email, password) => { // Não precisa ser async
    if (!email || !password) {
      return { success: false, message: "Preencha todos os campos" };
    }

    const usersStorage = JSON.parse(localStorage.getItem("users_db"));
    const hasUser = usersStorage?.find((u) => u.email === email);

    if (!hasUser) {
      return { success: false, message: "Usuário não cadastrado" };
    }

    if (hasUser.password !== password) {
      return { success: false, message: "E-mail ou senha incorretos" };
    }

    const token = Math.random().toString(36).substring(2);
    localStorage.setItem("user_token", JSON.stringify({ email, token }));
    setUser({ email });

    return { success: true };
  };


  const signup = (email, password) => {
    if (!email || !password) {
      return { success: false, message: "Preencha todos os campos" };
    }

    const usersStorage = JSON.parse(localStorage.getItem("users_db"));
    const hasUser = usersStorage?.find((u) => u.email === email);

    if (hasUser) {
      return { success: false, message: "Já existe uma conta com esse e-mail" };
    }

    const newUser = [...usersStorage, { email, password }];
    localStorage.setItem("users_db", JSON.stringify(newUser)); 
    
    return { success: true };
  };


  const signout = () => {
    setUser(null);
    localStorage.removeItem("user_token");
  };


  return (
    // 3. Expor o estado de loading no contexto
    <AuthContext.Provider value={{ user, signed: !!user, loading, signin, signup, signout }}>
      {children}
    </AuthContext.Provider>
  );
};

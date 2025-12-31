import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext({});

export const UserProvider = ({ children }) => {
  // 🔹 Inicializa o user diretamente do localStorage (evita null)
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("devburger:userData");
    return storedUser ? JSON.parse(storedUser) : {};
  });

  // 🔹 Atualiza o estado e o localStorage quando o usuário faz login
  const putUserData = (userData) => {
    setUser(userData);
    localStorage.setItem("devburger:userData", JSON.stringify(userData));
  };

  // 🔹 Remove dados de login ao sair
  const logout = () => {
    localStorage.removeItem("devburger:userData");
    setUser({});
  };

  // 🔹 Garante que, se houver dados no localStorage, sejam carregados
  useEffect(() => {
    const storedUser = localStorage.getItem("devburger:userData");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, putUserData, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};

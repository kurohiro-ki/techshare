import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const demoUser = { name: 'Tech Taro' };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{
      user,
      login: () => setUser(demoUser),
      logout: () => setUser(null),
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

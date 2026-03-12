import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check storage on load
  useEffect(() => {
    const storedUser = localStorage.getItem('subs_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const register = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const usersInfo = localStorage.getItem('subs_users');
        const users = usersInfo ? JSON.parse(usersInfo) : [];
        
        if (users.find(u => u.email === email)) {
          return reject('Email already in use');
        }
        
        const newUser = { id: Date.now(), name, email, password };
        users.push(newUser);
        localStorage.setItem('subs_users', JSON.stringify(users));
        
        const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
        setUser(sessionUser);
        localStorage.setItem('subs_user', JSON.stringify(sessionUser));
        resolve(sessionUser);
      }, 500);
    });
  };

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const usersInfo = localStorage.getItem('subs_users');
        const users = usersInfo ? JSON.parse(usersInfo) : [];
        
        const foundUser = users.find(u => u.email === email && u.password === password);
        
        if (foundUser) {
          const sessionUser = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
          setUser(sessionUser);
          localStorage.setItem('subs_user', JSON.stringify(sessionUser));
          resolve(sessionUser);
        } else {
          reject('Invalid email or password');
        }
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('subs_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, loading }}>
        {children}
    </AuthContext.Provider>
  );
};

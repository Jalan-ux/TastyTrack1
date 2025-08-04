import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export function useUser() {
  return useContext(UserContext);
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('tt_user');
    return stored ? JSON.parse(stored) : null;
  });

  function login(userInfo) {
    setUser(userInfo);
    localStorage.setItem('tt_user', JSON.stringify(userInfo));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('tt_user');
  }

  // Sync user state with localStorage on mount (in case of manual edits)
  useEffect(() => {
    const stored = localStorage.getItem('tt_user');
    if (stored && !user) setUser(JSON.parse(stored));
  }, []);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
} 
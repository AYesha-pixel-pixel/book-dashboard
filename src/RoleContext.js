import React, { createContext, useState } from 'react';

export const RoleContext = createContext();

const RoleProvider = ({ children }) => {
  const [role, setRole] = useState('user');

  const toggleRole = () => {
    setRole(role === 'user' ? 'admin' : 'user');
  };

  return (
    <RoleContext.Provider value={{ role, toggleRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export default RoleProvider;
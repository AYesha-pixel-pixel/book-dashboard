import React, { useContext } from 'react';
import { RoleContext } from './RoleContext';

const RoleSwitcher = () => {
  const { role, toggleRole } = useContext(RoleContext);

  return (
    <div style={{
      backgroundColor: '#FFF9C4',
      padding: '20px',
      borderRadius: '20px',
      marginBottom: '25px',
      textAlign: 'center'
    }}>
      <h2> Current Role: {role}</h2>

      <button
        onClick={toggleRole}
        style={{
          backgroundColor: '#F8BBD0',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '10px',
          cursor: 'pointer'
        }}
      >
        Switch Role
      </button>
    </div>
  );
};

export default RoleSwitcher;

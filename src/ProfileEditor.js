import React, { useState } from 'react';

const ProfileEditor = () => {
  const [user, setUser] = useState({
    name: 'Ayesha',
    age: 20
  });

  return (
    <div style={{
      backgroundColor: '#FFF9C4',
      padding: '25px',
      borderRadius: '20px',
      maxWidth: '450px',
      margin: 'auto',
      boxShadow: '0 5px 12px rgba(0,0,0,0.08)'
    }}>
      <h2 style={{ color: '#F06292' }}>Profile Editor</h2>

      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) =>
          setUser({ ...user, name: e.target.value })
        }
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '10px',
          borderRadius: '10px',
          border: 'none',
          backgroundColor: '#F8BBD0'
        }}
      />

      <input
        type="number"
        placeholder="Enter Age"
        onChange={(e) =>
          setUser({ ...user, age: e.target.value })
        }
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '10px',
          border: 'none',
          backgroundColor: '#F8BBD0'
        }}
      />
    </div>
  );
};

export default ProfileEditor;
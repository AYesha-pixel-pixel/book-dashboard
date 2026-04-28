import React from 'react';
import ProfileEditor from './ProfileEditor';
import BookList from './BookList';
import RoleSwitcher from './RoleSwitcher';
import RoleProvider from './RoleContext';

function App() {
  const styles = {
    page: {
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#FFF3E0',
      fontFamily: 'Arial'
    },

    sidebar: {
      width: '230px',
      backgroundColor: '#FFE0B2',
      padding: '25px',
      borderRadius: '0 25px 25px 0'
    },

    logo: {
      fontSize: '42px',
      fontWeight: 'bold',
      marginBottom: '35px',
      color: '#6D4C41'
    },

    menu: {
      backgroundColor: '#FFF9C4',
      padding: '14px',
      marginBottom: '15px',
      borderRadius: '14px',
      fontWeight: 'bold',
      color: '#6D4C41',
      cursor: 'pointer',
      textAlign: 'center'
    },

    main: {
      flex: 1,
      padding: '30px'
    },

    heading: {
      textAlign: 'center',
      color: '#F06292',
      fontSize: '52px',
      marginBottom: '30px',
      fontWeight: 'bold'
    },

    section: {
      marginBottom: '30px'
    }
  };

  return (
    <RoleProvider>
      <div style={styles.page}>

        {/* Sidebar */}
        <div style={styles.sidebar}>
          <h2 style={styles.logo}>My App</h2>

          <div style={styles.menu}>Profile</div>
          <div style={styles.menu}>Books</div>
          <div style={styles.menu}>Tasks</div>
          <div style={styles.menu}>Settings</div>
        </div>

        {/* Main Content */}
        <div style={styles.main}>
          <h1 style={styles.heading}>Book Dashboard</h1>

          <div style={styles.section}>
            <ProfileEditor />
          </div>

          <div style={styles.section}>
            <RoleSwitcher />
          </div>

          <div style={styles.section}>
            <BookList />
          </div>
        </div>

      </div>
    </RoleProvider>
  );
}

export default App;
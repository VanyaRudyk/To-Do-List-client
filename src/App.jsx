import { useState, useEffect } from 'react';
import { authAPI } from './services/api';
import Login from './components/Login';
import Register from './components/Register';
import ToDoLists from './components/ToDoLists';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Перевіряем, чи є існуючий користувач
    const savedUser = authAPI.getCurrentUser();
    if (savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    authAPI.logout();
    setUser(null);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div>Завантаження...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app">
        <div className="app-header">
          <h1>📝To Do List</h1>
        </div>
        <div className="app-content">
          <div>
            <div className="auth-tabs">
              <button
                className={!showRegister ? 'active' : ''}
                onClick={() => setShowRegister(false)}
              >
                Вхід
              </button>
              <button
                className={showRegister ? 'active' : ''}
                onClick={() => setShowRegister(true)}
              >
                Реєстрація
              </button>
            </div>
            {showRegister ? (
              <Register onRegister={handleLogin} />
            ) : (
              <Login onLogin={handleLogin} />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>📝 To Do List</h1>
        <div className="user-info">
          <span>👤 {user.userName}</span>
          <span className="role-badge">
            {user.roles?.includes('Admin') ? '👑 Admin' : '👤 User'}
          </span>
          <button onClick={handleLogout} className="btn-secondary" style={{ marginLeft: '1rem' }}>
            Вихід
          </button>
        </div>
      </div>
      <div className="app-content">
        <ToDoLists user={user} />
      </div>
    </div>
  );
}

export default App;

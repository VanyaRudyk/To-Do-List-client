import { useState, useEffect } from 'react';
import { todoListAPI, todoAPI } from '../services/api';
import ToDoListForm from './ToDoListForm';
import ToDoList from './ToDoList';
import './ToDoLists.css';

const ToDoLists = ({ user }) => {
  const [lists, setLists] = useState([]);
  const [selectedListId, setSelectedListId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadLists();
  }, []);

  const loadLists = async () => {
    try {
      setLoading(true);
      const data = await todoListAPI.getAll();
      setLists(data);
    } catch (err) {
      setError(err.message || 'Помилка завантаження списків');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateList = async (name) => {
    try {
      await todoListAPI.create({ name });
      await loadLists();
      setShowForm(false);
    } catch (err) {
      setError(err.message || 'Помилка створення списку');
    }
  };

  const handleDeleteList = async (id) => {
    if (!window.confirm('Вы впевнені, що хочете видалити цей список?')) {
      return;
    }
    try {
      await todoListAPI.delete(id);
      if (selectedListId === id) {
        setSelectedListId(null);
      }
      await loadLists();
    } catch (err) {
      setError(err.message || 'Помилка видалення списку');
    }
  };

  const handleUpdateList = async (id, name) => {
    try {
      await todoListAPI.update(id, { name });
      await loadLists();
    } catch (err) {
      setError(err.message || 'Помилка оновлення списку');
    }
  };

  const selectedList = lists.find((l) => l.id === selectedListId);

  return (
    <div className="todo-lists-container">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Списки задач</h2>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            + Новий список
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <div className="loading">Завантаження...</div>
        ) : (
          <div className="lists">
            {lists.length === 0 ? (
              <div className="empty-state">Немає списків задач</div>
            ) : (
              lists.map((list) => (
                <div
                  key={list.id}
                  className={`list-item ${selectedListId === list.id ? 'active' : ''}`}
                  onClick={() => setSelectedListId(list.id)}
                >
                  <div className="list-item-content">
                    <h3>{list.name}</h3>
                    <span className="list-count">{list.items?.length || 0} задач</span>
                  </div>
                  <div className="list-item-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const newName = prompt('Введіть нову назву:', list.name);
                        if (newName) {
                          handleUpdateList(list.id, newName);
                        }
                      }}
                      className="btn-icon"
                      title="Редагувати"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteList(list.id);
                      }}
                      className="btn-icon"
                      title="Видалити"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <div className="main-content">
        {showForm ? (
          <ToDoListForm
            onSubmit={handleCreateList}
            onCancel={() => setShowForm(false)}
          />
        ) : selectedList ? (
          <ToDoList list={selectedList} onUpdate={loadLists} />
        ) : (
          <div className="empty-selection">
            <p>Оберіть список задач або створіть новий</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToDoLists;




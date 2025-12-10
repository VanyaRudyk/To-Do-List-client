import { useState, useEffect } from 'react';
import { todoAPI } from '../services/api';
import ToDoForm from './ToDoForm';
import ToDoItem from './ToDoItem';
import './ToDoList.css';

const ToDoList = ({ list, onUpdate }) => {
  const [todos, setTodos] = useState(list.items || []);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTodos();
  }, [list.id]);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await todoAPI.getAll(list.id);
      setTodos(data);
    } catch (err) {
      setError(err.message || 'Помилка завантаження задач');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (todoData) => {
    try {
      await todoAPI.create({ ...todoData, toDoListId: list.id });
      await loadTodos();
      setShowForm(false);
    } catch (err) {
      setError(err.message || 'Помилка створення задачі');
    }
  };

  const handleUpdateTodo = async (id, data) => {
    try {
      await todoAPI.update(id, data);
      await loadTodos();
    } catch (err) {
      setError(err.message || 'Помилка оновлення задачі');
    }
  };

  const handleToggleStatus = async (id, isCompleted) => {
    try {
      setError('');
      await todoAPI.updateStatus(id, !isCompleted);
      await loadTodos();
    } catch (err) {
      setError(err.message || 'Помилка зміни статусу');
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!window.confirm('Вы впевнені, що хочете видалити цю задачу?')) {
      return;
    }
    try {
      await todoAPI.delete(id);
      await loadTodos();
    } catch (err) {
      setError(err.message || 'Помилка видалення задачі');
    }
  };

  const completedCount = todos.filter((t) => t.isCompleted).length;
  const totalCount = todos.length;

  return (
    <div className="todo-list">
      <div className="todo-list-header">
        <h2>{list.name}</h2>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Нова задача
        </button>
      </div>
      <div className="todo-list-stats">
        <span>
          Виконано: {completedCount} з {totalCount}
        </span>
        {totalCount > 0 && (
          <span className="progress">
            {Math.round((completedCount / totalCount) * 100)}%
          </span>
        )}
      </div>
      {error && <div className="error-message">{error}</div>}
      {showForm ? (
        <ToDoForm
          onSubmit={handleCreateTodo}
          onCancel={() => setShowForm(false)}
        />
      ) : (
        <>
          {loading ? (
            <div className="loading">Завантаження задач...</div>
          ) : todos.length === 0 ? (
            <div className="empty-state">Немає задач в цьому списку</div>
          ) : (
            <div className="todo-items">
              {todos.map((todo) => (
                <ToDoItem
                  key={todo.id}
                  todo={todo}
                  onUpdate={handleUpdateTodo}
                  onToggleStatus={handleToggleStatus}
                  onDelete={handleDeleteTodo}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ToDoList;


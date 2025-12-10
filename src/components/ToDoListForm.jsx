import { useState } from 'react';
import './ToDoListForm.css';

const ToDoListForm = ({ onSubmit, onCancel }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
      setName('');
    }
  };

  return (
    <div className="todo-list-form">
      <h2>Створити новий список</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Назва списку</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Введіть назву списку"
            required
            autoFocus
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">Створити</button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Скасування
          </button>
        </div>
      </form>
    </div>
  );
};

export default ToDoListForm;




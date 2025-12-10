import { useState } from 'react';
import './ToDoForm.css';

const ToDoForm = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      onSubmit(formData);
      if (!initialData) {
        setFormData({ title: '', description: '' });
      }
    }
  };

  return (
    <div className="todo-form">
      <h3>{initialData ? 'Редагувати задачу' : 'Нова задача'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Назва</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Введіть назву задачі"
            required
            autoFocus
          />
        </div>
        <div className="form-group">
          <label>Опис</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Введіть опис задачі"
            rows={3}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {initialData ? 'Зберегти' : 'Створити'}
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Скасування
          </button>
        </div>
      </form>
    </div>
  );
};

export default ToDoForm;




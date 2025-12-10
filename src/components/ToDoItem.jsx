import { useState } from 'react';
import ToDoForm from './ToDoForm';
import './ToDoItem.css';

const ToDoItem = ({ todo, onUpdate, onToggleStatus, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (data) => {
    onUpdate(todo.id, data);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <ToDoForm
        initialData={todo}
        onSubmit={handleUpdate}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
      <div className="todo-item-content">
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={() => onToggleStatus(todo.id, todo.isCompleted)}
          className="todo-checkbox"
        />
        <div className="todo-text">
          <h4 className={todo.isCompleted ? 'strikethrough' : ''}>{todo.title}</h4>
          {todo.description && (
            <p className={todo.isCompleted ? 'strikethrough' : ''}>{todo.description}</p>
          )}
        </div>
      </div>
      <div className="todo-item-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="btn-icon"
          title="Редагувати"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="btn-icon"
          title="Видалити"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ToDoItem;




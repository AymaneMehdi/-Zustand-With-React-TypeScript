import { FC, useState } from 'react';
import { useTodoStore } from '../store';

const TodoList: FC = () => {
  const { todos, addTodo, removeTodo, toggleTodo, updateTodo, clearTodos } =
    useTodoStore();
  const [input, setInput] = useState<string>('');
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>('');

  const handleAddTodo = (): void => {
    if (input.trim()) {
      addTodo(input);
      setInput('');
    }
  };

  const handleStartEdit = (id: number, text: string): void => {
    setEditId(id);
    setEditText(text);
  };

  const handleSaveEdit = (id: number): void => {
    if (editText.trim()) {
      updateTodo(id, editText);
      setEditId(null);
      setEditText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, id: number): void => {
    if (e.key === 'Enter') {
      handleSaveEdit(id);
    }
  };

  return (
    <div className="todo-container">
      <h2>Todo List</h2>
      <div className="todo-input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
          placeholder="Add a new todo..."
          className="input-field"
        />
        <button onClick={handleAddTodo} className="btn btn-primary">
          Add
        </button>
      </div>

      {todos.length > 0 && (
        <div className="todo-actions">
          <button onClick={clearTodos} className="btn btn-danger">
            Clear All
          </button>
        </div>
      )}

      <ul className="todo-list">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
          >
            <div className="todo-content">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="checkbox"
              />
              {editId === todo.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, todo.id)}
                  onBlur={() => handleSaveEdit(todo.id)}
                  autoFocus
                  className="edit-input"
                />
              ) : (
                <span
                  onDoubleClick={() => handleStartEdit(todo.id, todo.text)}
                  className="todo-text"
                  title="Double-click to edit"
                >
                  {todo.text}
                </span>
              )}
            </div>
            <div className="todo-actions-item">
              {editId === todo.id ? (
                <>
                  <button
                    onClick={() => handleSaveEdit(todo.id)}
                    className="btn btn-small btn-success"
                    title="Save changes"
                  >
                    ✓ Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="btn btn-small btn-secondary"
                    title="Cancel editing"
                  >
                    ✕ Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleStartEdit(todo.id, todo.text)}
                    className="btn btn-small btn-primary"
                    title="Click to edit this todo"
                  >
                    ✎ Edit
                  </button>
                  <button
                    onClick={() => removeTodo(todo.id)}
                    className="btn btn-small btn-danger"
                    title="Delete this todo"
                  >
                    🗑 Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p className="empty-message">No todos yet!</p>}
    </div>
  );
};

export default TodoList;

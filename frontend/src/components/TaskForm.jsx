import React, { useState } from 'react';

function TaskForm({ onAdd, loading }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle('');
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
        maxLength={100}
      />
      <button 
        type="submit" 
        className="add-btn" 
        disabled={!title.trim() || loading}
      >
        Add
      </button>
    </form>
  );
}

export default TaskForm;

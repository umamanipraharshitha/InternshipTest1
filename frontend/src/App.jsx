import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask } from './api/taskApi';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // all, active, completed

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(res.data);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (title) => {
    try {
      setError(null);
      const res = await createTask(title);
      setTasks([...tasks, res.data]);
    } catch (err) {
      setError('Failed to add task.');
    }
  };

  const handleToggleTask = async (id, currentStatus) => {
    try {
      setError(null);
      const res = await updateTask(id, { completed: !currentStatus });
      setTasks(tasks.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      setError('Failed to update task.');
    }
  };

  const handleEditTask = async (id, newTitle) => {
    try {
      setError(null);
      const res = await updateTask(id, { title: newTitle });
      setTasks(tasks.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      setError('Failed to edit task.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError(null);
      await deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>Task Manager</h1>
      </header>

      <TaskForm onAdd={handleAddTask} loading={loading} />

      {error && <div className="error-state">{error}</div>}

      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >All</button>
        <button 
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >Active</button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >Completed</button>
      </div>

      {loading ? (
        <div className="loading-state">Loading tasks...</div>
      ) : (
        <TaskList 
          tasks={filteredTasks} 
          onToggle={handleToggleTask} 
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
        />
      )}
    </div>
  );
}

export default App;

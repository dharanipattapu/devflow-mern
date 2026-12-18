import { useEffect, useState } from 'react';
import { fetchTasks, fetchStats, createTask, updateTask, deleteTask } from './api';
import { Plus, Trash2, CheckCircle2, Clock, AlertCircle, Search, RefreshCw } from 'lucide-react';
import './App.css';

const initialForm = {
  title: '',
  description: '',
  status: 'Todo',
  priority: 'Medium',
  category: 'Feature',
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, done: 0 });
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [filters, setFilters] = useState({ status: 'All', priority: 'All', search: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [tasksRes, statsRes] = await Promise.all([
        fetchTasks(filters),
        fetchStats(),
      ]);
      setTasks(tasksRes.data.data);
      setStats(statsRes.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to connect to backend API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters.status, filters.priority]);

  const handleSearch = (e) => {
    e.preventDefault();
    loadData();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.title.trim().length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }

    try {
      if (editingId) {
        await updateTask(editingId, form);
        setEditingId(null);
      } else {
        await createTask(form);
      }
      setForm(initialForm);
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || 'Error saving task.');
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      category: task.category,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      await updateTask(task._id, { status: newStatus });
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || 'Error updating status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || 'Error deleting task.');
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div>
          <h1>DevFlow</h1>
          <p className="subtitle">Engineering Task &amp; Bug Tracker (MERN Stack)</p>
        </div>
        <button className="btn-secondary" onClick={loadData}>
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card"><span>Total Tasks</span><strong>{stats.total}</strong></div>
        <div className="stat-card todo"><span>Todo</span><strong>{stats.todo}</strong></div>
        <div className="stat-card progress"><span>In Progress</span><strong>{stats.inProgress}</strong></div>
        <div className="stat-card done"><span>Done</span><strong>{stats.done}</strong></div>
      </div>

      {error && (
        <div className="error-banner">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      {/* Task Form */}
      <form className="task-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Task' : 'Create New Task'}</h2>
        <div className="form-row">
          <input
            type="text"
            placeholder="Task title (e.g., Fix Docker build cache)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="Feature">Feature</option>
            <option value="Bug">Bug</option>
            <option value="DevOps">DevOps</option>
            <option value="Documentation">Documentation</option>
          </select>
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>
        <textarea
          placeholder="Short description or reproduction steps..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={2}
        />
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            <Plus size={16} /> {editingId ? 'Update Task' : 'Add Task'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => { setEditingId(null); setForm(initialForm); }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Filters */}
      <div className="filter-bar">
        <form onSubmit={handleSearch} className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <button type="submit" className="btn-secondary">Search</button>
        </form>
        <div className="filter-selects">
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="All">All Statuses</option>
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          <select
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      {loading ? (
        <p className="empty-state">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="empty-state">No tasks found. Create your first task above!</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task._id} className={`task-card priority-${task.priority.toLowerCase()}`}>
              <div className="task-header">
                <div className="badges">
                  <span className="badge category">{task.category}</span>
                  <span className={`badge priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                </div>
                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task, e.target.value)}
                    className="status-select"
                  >
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                  <button className="btn-secondary small" onClick={() => handleEdit(task)}>Edit</button>
                  <button className="btn-danger small" onClick={() => handleDelete(task._id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h3>
                {task.status === 'Done' ? <CheckCircle2 size={16} className="icon-done" /> : <Clock size={16} className="icon-todo" />}
                {task.title}
              </h3>
              {task.description && <p className="task-desc">{task.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/todos`);
      const data = await res.json();
      setTodos(data);
    } catch (e) {
      console.error(e);
      alert('Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await fetch(`${API_URL}/api/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (res.ok) {
      const newTodo = await res.json();
      setTodos((prev) => [newTodo, ...prev]);
      setText('');
    } else {
      alert('Failed to add todo');
    }
  };

  const toggleDone = async (todo) => {
    const res = await fetch(`${API_URL}/api/todos/${todo._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !todo.done })
    });
    if (res.ok) {
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    }
  };

  const removeTodo = async (id) => {
    const res = await fetch(`${API_URL}/api/todos/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTodos((prev) => prev.filter((t) => t._id !== id));
    }
  };

  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24
      }}
    >
      <div
        style={{
          width: 'min(600px, 90vw)',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
          background: '#1f1f1f',
          border: '1px solid #2a2a2a',
          borderRadius: 12,
          padding: 24,
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          color: '#e5e7eb'
        }}
      >
        <h1 style={{ textAlign: 'center', margin: '0 0 16px' }}>MERN Todos</h1>

        <form onSubmit={addTodo} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a todo..."
            style={{
              padding: '10px 12px',
              flex: 1,
              background: '#111827',
              border: '1px solid #374151',
              color: '#e5e7eb',
              borderRadius: 8,
              outline: 'none'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 14px',
              borderRadius: 8,
              background: '#3b82f6',
              color: '#fff',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Add
          </button>
        </form>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul style={{ padding: 0, listStyle: 'none', margin: 0 }}>
            {todos.map((todo) => (
              <li
                key={todo._id}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0' }}
              >
                <input type="checkbox" checked={todo.done} onChange={() => toggleDone(todo)} />
                <span style={{ marginLeft: 4, textDecoration: todo.done ? 'line-through' : 'none' }}>
                  {todo.text}
                </span>
                <button
                  onClick={() => removeTodo(todo._id)}
                  style={{
                    marginLeft: 'auto',
                    padding: '6px 10px',
                    borderRadius: 8,
                    background: '#ef4444',
                    color: '#fff',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

export default App;
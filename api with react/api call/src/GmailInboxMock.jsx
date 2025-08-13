import React, { useEffect, useState } from 'react';

const EmailRow = ({ todo }) => {
    // 🔄 Hover State
  const [isHovered, setIsHovered] = useState(false);        // Adds an outline when the mouse hovers over a row.

  const getRandomTime = () => {
    const hours = Math.floor(Math.random() * 12) + 1;
    const minutes = Math.floor(Math.random() * 60)
      .toString()
      .padStart(2, '0');
    const ampm = Math.random() > 0.5 ? 'AM' : 'PM';
    return `${hours}:${minutes} ${ampm}`;
  };

  const rowStyle = {
    borderBottom: '1px solid #e0e0e0',
    background: todo.completed ? '#faf5f5ff' : '#f5faff',
    cursor: 'pointer',
    position: 'relative',
    outline: isHovered ? '2px solid blue' : 'none',
    outlineOffset: '-2px',
    borderRadius: '4px',
    height: '48px',
    verticalAlign: 'middle',
  };

  return (
    <tr
      style={rowStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <td style={{ width: 20, padding: '0 8px', verticalAlign: 'middle' }}>
        <input type="checkbox" style={{ cursor: 'pointer', margin: 0 }} />
      </td>
      <td style={{ width: 20, padding: '0', verticalAlign: 'middle' }}>
        <span style={{ color: '#e3e00de6', fontSize: 16 }}>★</span>
      </td>
      <td
        style={{
          fontWeight: todo.completed ? 'normal' : 'bold',
          padding: '0',
          verticalAlign: 'middle',
          width: '80px',
          color: '#090909ff',
        }}
      >
        User {todo.id}
      </td>
      
      <td
        style={{
          padding: '0 8px',
          verticalAlign: 'middle',
          textAlign: 'left', // Force left alignment for entire cell
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {todo.id % 3 === 0 && (
            <span
              style={{
                background: todo.completed ? '#ddefe5ff' : '#bee4fd',
                color: todo.completed ? '#0a8f6e' : '#1a73e8',
                borderRadius: 4,
                padding: '2px 4px',
                fontSize: 12,
                marginRight: 8,
                flexShrink: 0,
              }}
            >
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
          )}
          <span
            style={{
              fontWeight: todo.completed ? 'normal' : 'bold',
              color: '#222',
              textAlign: 'left',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              flex: 1,
              minWidth: 0,
            }}
          >
            {todo.title}
          </span>
        </div>
      </td>

      <td
        style={{
          textAlign: 'right',
          color: '#888',
          width: 100,
          padding: '0 10px',
          verticalAlign: 'middle',
        }}
      >
        {getRandomTime()}                   
      </td>
    </tr>
  );
};


export default function EmailInboxMock() {
        // ✅ State Variables
  const [todos, setTodos] = useState([]);                       // todos: stores the list of emails
  const [loading, setLoading] = useState(true);                 // loading: true when data is being fetched
  const [error, setError] = useState(null);                     // error: stores any error message
  const [visibleCount, setVisibleCount] = useState(1000);       // visibleCount: controls how many emails are shown (defaults to 1000)


        // 📥 fetch Todos Function
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/todos/'
      );
      if (!response.ok) throw new Error('Failed to fetch emails');
      const data = await response.json();
      if (!data.length) throw new Error('No emails found');
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {         // useEffect Hook
    fetchTodos();           // Runs once on component mount and fetches the email data.
  }, []);


    // 🔁 handleRefresh
  const handleRefresh = () => {         
    fetchTodos();                       // Re-fetches all emails
    setVisibleCount(todos.length);      // Sets visible count to the full list
  };

  if (loading) {
    return (
      <div
        style={{
          padding: 20,
          fontFamily: 'Arial, sans-serif',
          textAlign: 'center',
        }}
      >
        Loading emails...
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          padding: 20,
          fontFamily: 'Arial, sans-serif',
          color: 'red',
          textAlign: 'center',
        }}
      >
        Error: {error}
        <button
          onClick={handleRefresh}
          style={{
            marginLeft: 10,
            padding: '4px 8px',
            background: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: 4,
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100vw',
        minHeight: '100vh',
        margin: 0,
        padding: 0,
        background: '#fafbfc',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: 10,
          display: 'flex',
          justifyContent: 'space-between',
          borderBottom: '1px solid #eee',
        }}
      >
        <button
          onClick={handleRefresh}
          disabled={loading}
          style={{
            padding: '4px 8px',
            background: '#ea0909ff',
            border: '1px solid #ccc',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
        <span style={{ color: '#666', fontSize: 12 }}>
          Showing {Math.min(visibleCount, todos.length)} of {todos.length}{' '}
          emails
        </span>
      </div>

      <table
        width="100%"
        cellPadding={0}
        cellSpacing={0}
        style={{ fontSize: 13 }}
      >
        <tbody>
          {todos.slice(0, visibleCount).map((todo) => (
            <EmailRow key={todo.id} todo={todo} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

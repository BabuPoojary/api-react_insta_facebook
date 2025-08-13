import React, { useEffect, useState } from 'react';

const EmailRow = ({ todo }) => {

    const [isHovered, setIsHovered] = useState(false);

    const getRandomTime = () => {
        const hours = Math.floor(Math.random() * 12) + 1;
        const minutes = Math.floor(Math.random() * 60).toString().padStart(2, '0');
            const ampm = Math.random() > 0.5 ? 'AM' : 'PM';
            return `${hours}:${minutes} ${ampm}`;

    };

    const rowStyle = {
      borderBottom: '1px solid #e0e0e0',
      background: '#ffffffff',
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
            <td><input type="checkbox" style={{ cursor: 'pointer', margin: 0 }} /></td>
            <td><span style={{ color: '#e3e00de6', fontSize: '26px' }}>★</span></td>
            <td style={{ color: '#090909ff' }}>User {todo.id}</td>
            <td style={{ color: '#090909ff' }}>{todo.title}</td>
            <td style={{ color: '#090909ff' }}>{getRandomTime()}</td>
            
        </tr>
    );
};


const EmailInboxMock = () =>   {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);     
    const [visibleCount, setVisibleCount] = useState(1000);

    const fetchTodos = async () => { 
        try {
            // setLoading(true);
            // setError(null);
            const response = await fetch('https://jsonplaceholder.typicode.com/todos/');
            if (!response.ok) throw new Error('Failed to fetch emails');
            const data = await response.json();
            // if (!data.length) throw new Error('No emails found');
            setTodos(data);
            // setVisibleCount(data.length);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

      return (
        <div
          style={{
            width: '100vw',
            minHeight: '100vh',
            margin: 0,
            padding: '70px',
            background: '#fafbfc',
            fontFamily: 'Arial, sans-serif',
          }}
        >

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
};

export default EmailInboxMock;


 
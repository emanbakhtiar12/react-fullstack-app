import React, { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const getMessage = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://backend.codetokloud.com/api/data');

      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage('Failed to fetch message');
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React Frontend</h1>
      <button onClick={getMessage}>Get Message</button>
      <p>{loading ? 'Loading...' : message}</p>
    </div>
  );
}

export default App;


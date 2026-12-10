import { useState, useCallback } from 'react';

function Child({ onAction }) {
  return <button onClick={() => onAction('привет')}>Вызвать callback</button>;
}

export default function FunctionDemo() {
  const [log, setLog] = useState([]);

  const handleAction = useCallback((msg) => {
    setLog((prev) => [...prev, `${new Date().toLocaleTimeString()}: ${msg}`]);
  }, []);

  const handleClear = () => {
    setLog([]);
  };

  return (
    <section>
      <h2>Функции</h2>
      <Child onAction={handleAction} />
      <button onClick={handleClear}>Очистить лог</button>
      <ul>
        {log.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </section>
  );
}
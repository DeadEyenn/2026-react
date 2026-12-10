import { useState } from 'react';

export default function NumberDemo() {
  const [count, setCount] = useState(0);
  const [raw, setRaw] = useState('3.14');

  return (
    <section>
      <h2>Числа</h2>
      <p>Счётчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Сброс</button>

      <p>toFixed(2): {(count / 3).toFixed(2)}</p>
      <p>Math.round(count / 3): {Math.round(count / 3)}</p>
      <p>Math.max(count, 10): {Math.max(count, 10)}</p>

      <input value={raw} onChange={(e) => setRaw(e.target.value)} />
      <p>parseInt("{raw}"): {parseInt(raw) || 0}</p>
      <p>parseFloat("{raw}"): {parseFloat(raw) || 0}</p>
      <p>Целое ли {raw}? {Number.isInteger(Number(raw)) ? 'Да' : 'Нет'}</p>
    </section>
  );
}
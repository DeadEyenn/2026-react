import { useState } from 'react';
import { DEFAULT_USER } from '../data/mockData';

export default function ObjectDemo() {
  const [user, setUser] = useState(DEFAULT_USER);
  const { name, age, city } = user;

  return (
    <section>
      <h2>Объекты</h2>
      <p>{name}, {age} лет, {city}</p>

      <button onClick={() => setUser({ ...user, age: age + 1 })}>+1 год</button>
      <input
        value={city}
        onChange={(e) => setUser({ ...user, city: e.target.value })}
        placeholder="Город"
      />

      <p>Количество ключей: {Object.keys(user).length}</p>
      <p>Ключи: {Object.keys(user).join(', ')}</p>
      <p>Значения: {Object.values(user).join(', ')}</p>
      <p>Пары: {Object.entries(user).map(([k, v]) => `${k}=${v}`).join('; ')}</p>
    </section>
  );
}
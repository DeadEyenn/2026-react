import { useState } from 'react';
import { DEFAULT_ITEMS } from '../data/mockData';

export default function ArrayDemo() {
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [newItem, setNewItem] = useState('');

  const totalLength = items.reduce((acc, i) => acc + i.length, 0);
  const sorted = [...items].sort();

  const handleAdd = () => {
    if (!newItem.trim()) return;
    setItems([...items, newItem.trim()]);
    setNewItem('');
  };

  const handleRemove = (target) => {
    setItems(items.filter((item) => item !== target));
  };

  return (
    <section>
      <h2>Массивы</h2>
      <input
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Новый элемент"
      />
      <button onClick={handleAdd}>Добавить</button>

      <ul>
        {items.map((i) => (
          <li key={i}>
            {i} <button onClick={() => handleRemove(i)}>Удалить</button>
          </li>
        ))}
      </ul>

      <p>Длина (length): {items.length}</p>
      <p>Сортировка (sort): {sorted.join(', ')}</p>
      <p>Всего символов (reduce): {totalLength}</p>
      <p>Есть ли Svelte (includes): {items.includes('Svelte') ? 'Да' : 'Нет'}</p>
      <p>Первое длинное (find): {items.find((i) => i.length > 4) ?? '—'}</p>
    </section>
  );
}
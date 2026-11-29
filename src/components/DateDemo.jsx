import { useState, useEffect } from 'react';

export default function DateDemo() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const nextYear = new Date(now.getFullYear() + 1, 0, 1);
  const daysLeft = Math.ceil((nextYear - now) / (1000 * 60 * 60 * 24));

  return (
    <section>
      <h2>Даты</h2>
      <p>Сейчас: {now.toLocaleTimeString()}</p>
      <p>Год: {now.getFullYear()}</p>
      <p>Месяц: {now.getMonth() + 1}</p>
      <p>День недели: {now.toLocaleDateString('ru-RU', { weekday: 'long' })}</p>
      <p>Дата: {now.toLocaleDateString('ru-RU')}</p>
      <p>Дней до Нового года: {daysLeft}</p>
    </section>
  );
}
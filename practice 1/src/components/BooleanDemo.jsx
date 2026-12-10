import { useState } from 'react';

export default function BooleanDemo() {
  const [isVisible, setIsVisible] = useState(true);
  const [isDark, setIsDark] = useState(false);

  return (
    <section>
      <h2>Булевы значения</h2>
      <button onClick={() => setIsVisible((v) => !v)}>Показать / Скрыть</button>
      <button onClick={() => setIsDark((d) => !d)}>Сменить тему</button>

      {isVisible && <p>Видимый блок</p>}
      {isDark ? <p>Тёмная тема</p> : <p>Светлая тема</p>}

      <p>!isVisible = {String(!isVisible)}</p>
      <p>isVisible && isDark = {String(isVisible && isDark)}</p>
      <p>isVisible || isDark = {String(isVisible || isDark)}</p>
    </section>
  );
}
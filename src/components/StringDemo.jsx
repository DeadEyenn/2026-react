import { useState} from 'react';
import{
trimString,
findSubstring,
matchPattern,
capitalize,
reverseString,
} from '../utils/stringHelpers';
const GREETING = 'Hello , World! ';

export default function StringDemo(){
    const [text,setText] = useState('React-это круто');

    return( <section>
      <h2>Строки</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Константа: "{trimString(GREETING)}"</p>
      <p>Длина: {text.length}</p>
      <p>Верхний регистр: {text.toUpperCase()}</p>
      <p>Нижний регистр: {text.toLowerCase()}</p>
      <p>Есть ли "React": {findSubstring(text, 'React') ? 'Да' : 'Нет'}</p>
      <p>Совпадения по /\w+/g: {JSON.stringify(matchPattern(text, /\w+/g))}</p>
      <p>С капитализацией: {capitalize(text)}</p>
      <p>Задом наперёд: {reverseString(text)}</p>
      <p>Замена "круто" на "огонь": {text.replace('круто', 'огонь')}</p>
      <p>Разбивка по пробелу: {JSON.stringify(text.split(' '))}</p>
    </section>
  );
}

  
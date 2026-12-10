export default function NullUndefinedDemo() {
  const user = { name: 'Иван' };
  const fallback = null;
  let emptyVar;

  return (
    <section>
      <h2>null и undefined</h2>
      <p>Город: {user?.address?.city ?? 'не указан'}</p>
      <p>Значение: {fallback ?? 'по умолчанию'}</p>
      <p>typeof undefined: {typeof undefined}</p>
      <p>typeof null: {typeof null}</p>
      <p>emptyVar == null: {String(emptyVar == null)}</p>
      <p>emptyVar === undefined: {String(emptyVar === undefined)}</p>
    </section>
  );
}
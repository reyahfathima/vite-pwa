export default function BookCard({ book, onAdd }) {
  const info = book.volumeInfo;

  return (
    <div className="card">
      <img
        src={info.imageLinks?.thumbnail}
        alt={info.title}
      />
      <h3>{info.title}</h3>
      <p>{info.authors?.join(", ")}</p>
      <button onClick={() => onAdd(book)}>Add</button>
    </div>
  );
}
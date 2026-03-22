export default function MyBooks({ books, onRemove }) {
  return (
    <div>
      <h2>My Books</h2>

      <div className="grid">
        {books.map((book, index) => {
          const info = book.volumeInfo;

          return (
            <div className="card" key={index}>
              <img
                src={info.imageLinks?.thumbnail}
                alt={info.title}
              />
              <h3>{info.title}</h3>
              <p>{info.authors?.join(", ")}</p>

              <button onClick={() => onRemove(index)}>
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
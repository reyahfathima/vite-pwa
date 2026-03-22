import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import MyBooks from "./components/MyBooks";
import { searchBooks } from "./api";

function App() {
  const [results, setResults] = useState([]);
  const [myBooks, setMyBooks] = useState([]);

  // Load saved books
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("books")) || [];
    setMyBooks(saved);
  }, []);

  // Save books
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(myBooks));
  }, [myBooks]);

  const handleSearch = async (query) => {
    const data = await searchBooks(query);
    setResults(data);
  };

  const addBook = (book) => {
  const alreadyExists = myBooks.find((b) => b.id === book.id);

  if (!alreadyExists) {
    setMyBooks([...myBooks, book]);
  }
  };

  const removeBook = (index) => {
  const updated = [...myBooks];
  updated.splice(index, 1);
  setMyBooks(updated);
  };

  return (
    <div>
      <h1>MINI GOODREADS </h1>

      <SearchBar onSearch={handleSearch} />

      <div className="grid">
        {results.map((book) => (
          <BookCard key={book.id} book={book} onAdd={addBook} />
        ))}
      </div>

      <MyBooks books={myBooks} onRemove={removeBook} />
    </div>
  );
}

export default App;
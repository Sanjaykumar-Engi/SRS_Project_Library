import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { Link } from "react-router-dom";

const BookList = () => {
  const { books } = useContext(BookContext);

  return (
    <div>
      <h2>Book List</h2>

      <Link to="/add">
        <button>Add Book</button>
      </Link>

      {books.map((book) => (
        <div key={book.id}>
          <Link to={`/book/${book.id}`}>
            {book.title} - {book.availability}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default BookList;

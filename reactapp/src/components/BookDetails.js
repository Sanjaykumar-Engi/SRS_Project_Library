import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { useParams, Link } from "react-router-dom";

const BookDetails = () => {
  const { books } = useContext(BookContext);
  const { id } = useParams();

  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return <h2>Book Details</h2>;
  }

  return (
    <div>
      <h2>Book Details</h2>
      <p>Title: {book.title}</p>
      <p>Author: {book.author}</p>
      <p>Status: {book.availability}</p>

      <Link to={`/update/${book.id}`}>Update Availability</Link>
    </div>
  );
};

export default BookDetails;

import { useParams, Link } from 'react-router-dom';
import { useContext } from 'react';
import { BookContext } from '../context/BookContext';

export default function BookDetails() {
  const { id } = useParams();
  const { books } = useContext(BookContext);
  const book = books.find((b) => b.id.toString() === id);

  if (!book) return null;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Availability: {book.availability}</p>
      <Link to={`/update/${book.id}`}>Update Availability</Link>
    </div>
  );
}

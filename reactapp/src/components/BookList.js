import { useContext } from 'react';
import { BookContext } from '../context/BookContext';
import { Link } from 'react-router-dom';

export default function BookList() {
  const { books } = useContext(BookContext);

  return (
    <div>
      {books.map((book) => (
        <Link key={book.id} to={`/book/${book.id}`}>
          <p>{book.title}</p>
        </Link>
      ))}
    </div>
  );
}

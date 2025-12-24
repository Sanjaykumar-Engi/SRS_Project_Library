import { useParams, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { BookContext } from '../context/BookContext';

export default function UpdateAvailability() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, updateAvailability } = useContext(BookContext);
  const book = books.find((b) => b.id.toString() === id);

  if (!book) return null;

  return (
    <div>
      <h2>{book.title}</h2>

      <select
        value={book.availability}
        onChange={(e) => updateAvailability(book.id, e.target.value)}
      >
        <option value="Available">Available</option>
        <option value="Checked Out">Checked Out</option>
      </select>

      <button onClick={() => navigate(`/book/${book.id}`)}>
        Update Availability
      </button>

      <button onClick={() => navigate(`/book/${book.id}`)}>
        Back to Book
      </button>
    </div>
  );
}

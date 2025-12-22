import React, { useContext, useState } from "react";
import { BookContext } from "../context/BookContext";
import { useParams, useHistory } from "react-router-dom";

const UpdateAvailability = () => {
  const { books, updateAvailability } = useContext(BookContext);
  const { id } = useParams();
  const history = useHistory();

  const book = books.find((b) => b.id === Number(id));

  /* Hook MUST be before any return */
  const [status, setStatus] = useState(
    book ? book.availability : "Available"
  );

  if (!book) {
    return <h2>Update Availability</h2>;
  }

  const handleUpdate = () => {
    updateAvailability(book.id, status);
    history.push(`/book/${book.id}`);
  };

  return (
    <div>
      <h2>Update Availability</h2>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Available">Available</option>
        <option value="Checked Out">Checked Out</option>
      </select>

      <button onClick={handleUpdate}>Submit</button>
      <button onClick={() => history.push(`/book/${book.id}`)}>
        Back to Book
      </button>
    </div>
  );
};

export default UpdateAvailability;

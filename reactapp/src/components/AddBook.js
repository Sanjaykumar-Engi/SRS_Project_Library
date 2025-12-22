import React, { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";
import { useHistory } from "react-router-dom";

const AddBook = () => {
  const { addBook } = useContext(BookContext);
  const history = useHistory();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addBook({
      id: Date.now(),
      title,
      author,
      availability: "Available",
    });

    history.push("/");
  };

  return (
    <div>
      <h2>Add Book</h2>

      <label>Book Title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Author</label>
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default AddBook;

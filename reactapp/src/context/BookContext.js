import React, { createContext, useState } from "react";

const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "React Book",
      author: "Dan",
      availability: "Available",
    },
  ]);

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const updateAvailability = (id, status) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, availability: status } : book
      )
    );
  };

  return (
    <BookContext.Provider value={{ books, addBook, updateAvailability }}>
      {children}
    </BookContext.Provider>
  );
};

export { BookContext };
export default BookProvider;

import { createContext, useState } from 'react';

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const updateAvailability = (id, availability) => {
    setBooks(
      books.map((b) =>
        b.id === id ? { ...b, availability } : b
      )
    );
  };

  return (
    <BookContext.Provider value={{ books, addBook, updateAvailability }}>
      {children}
    </BookContext.Provider>
  );
};

import { useContext, useState } from 'react';
import { BookContext } from '../context/BookContext';
import { useNavigate } from 'react-router-dom';

export default function AddBook() {
  const { addBook } = useContext(BookContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const submit = () => {
    addBook({
      id: Date.now(),
      title,
      author,
      availability: 'Available'
    });
    navigate('/');
  };

  return (
    <div>
      <input placeholder="Book Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </div>
  );
}

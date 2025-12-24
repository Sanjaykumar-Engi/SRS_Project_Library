import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { BookProvider } from './context/BookContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BookProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </BookProvider>
);

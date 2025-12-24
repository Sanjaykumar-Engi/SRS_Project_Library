import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import App from './App';
import { BookProvider } from './context/BookContext';
import { MemoryRouter } from 'react-router-dom';

afterEach(cleanup);

const customRender = () => render(<BookProvider><MemoryRouter><App /></MemoryRouter></BookProvider>);

test('renders book list page and checks for initial text', () => {
  customRender();
  expect(screen.getByText(/book list/i)).toBeInTheDocument();
});

test('adds new book and checks if it appears in the list', async () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Great Gatsby' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'F. Scott Fitzgerald' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/home/i));
  await waitFor(() => {
    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
  });
});

test('displays correct details for a book when clicked', async () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Moby Dick' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'Herman Melville' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/home/i));
  fireEvent.click(screen.getByText('Moby Dick'));
  expect(screen.getByText('Moby Dick')).toBeInTheDocument();
  expect(screen.getByText('Author: Herman Melville')).toBeInTheDocument();
});

test('updates book availability correctly', async () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: '1984' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'George Orwell' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/home/i));
  fireEvent.click(screen.getByText('1984'));
  fireEvent.click(screen.getByText(/update availability/i));
  fireEvent.change(screen.getByDisplayValue('Available'), { target: { value: 'Checked Out' } });
  fireEvent.click(screen.getByText(/update availability/i));
  expect(screen.getByText('Availability: Checked Out')).toBeInTheDocument();
});

test('updates book availability correctly 2', async () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Game of Thrones' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'George RR Martin' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/home/i));
  fireEvent.click(screen.getByText('Game of Thrones'));
  fireEvent.click(screen.getByText(/update availability/i));
  fireEvent.change(screen.getByDisplayValue('Available'), { target: { value: 'Checked Out' } });
  fireEvent.click(screen.getByText(/update availability/i));
  expect(screen.getByText('Availability: Checked Out')).toBeInTheDocument();
});

test('displays the correct text on book list page', () => {
  customRender();
  expect(screen.getByText(/Book List/)).toBeInTheDocument();
});

test('displays the correct text on Add Book page', () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  expect(screen.getByPlaceholderText(/book title/i)).toBeInTheDocument();
  expect(screen.getByText(/Submit/)).toBeInTheDocument();
});

test('checks if Back to Book button works in Update Availability page', () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Catcher in the Rye' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'J.D. Salinger' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/home/i));
  fireEvent.click(screen.getByText('The Catcher in the Rye'));
  fireEvent.click(screen.getByText(/update availability/i));
  fireEvent.click(screen.getByText(/back to book/i));
  expect(screen.getByText('The Catcher in the Rye')).toBeInTheDocument();
});

test('checks if Add Book button is working after adding a book', async () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Pride and Prejudice' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'Jane Austen' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/home/i));
  await waitFor(() => {
    expect(screen.getByText('Pride and Prejudice')).toBeInTheDocument();
  });
});

test('displays the correct availability options', async () => {
  customRender();
  fireEvent.click(screen.getByTestId('add-book-button'));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Hobbit' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'J.R.R. Tolkien' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/home/i));
  fireEvent.click(screen.getByText('The Hobbit'));
  fireEvent.click(screen.getByText(/update availability/i));
  expect(screen.getByDisplayValue('Available')).toBeInTheDocument();
  expect(screen.getByText('Checked Out')).toBeInTheDocument();
});
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('shows login page and rejects invalid credentials', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'wrong' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'wrong' } });
  fireEvent.click(screen.getByRole('checkbox', { name: /terms/i }));
  fireEvent.click(screen.getByRole('button', { name: /log in/i }));

  expect(screen.getByText(/invalid username or password/i)).toBeInTheDocument();
});

test('logs in with static admin credentials and shows welcome message', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'admin' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'admin' } });
  fireEvent.click(screen.getByRole('checkbox', { name: /terms/i }));
  fireEvent.click(screen.getByRole('button', { name: /log in/i }));

  expect(screen.getByText(/welcome, admin/i)).toBeInTheDocument();
  expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
});

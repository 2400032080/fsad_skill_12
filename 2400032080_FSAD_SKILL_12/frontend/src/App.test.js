import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./services/api');

test('renders app sections', () => {
  render(<App />);
  expect(screen.getByText(/add student/i)).toBeInTheDocument();
  expect(screen.getByText(/student list/i)).toBeInTheDocument();
});

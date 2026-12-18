import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the planner heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /bmi & diet planner/i })).toBeInTheDocument();
});

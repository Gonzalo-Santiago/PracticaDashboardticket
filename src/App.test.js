import { render, screen } from '@testing-library/react';
import App from './App';

test('renders tutorial heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Tutorial de Implementación/i);
  expect(headingElement).toBeInTheDocument();
});

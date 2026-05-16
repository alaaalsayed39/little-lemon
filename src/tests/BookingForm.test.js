import { render, screen } from '@testing-library/react';
import BookingForm from '../components/BookingForm';
import { BrowserRouter } from 'react-router-dom';

test('renders booking form heading', () => {
  render(
    <BrowserRouter>
      <BookingForm />
    </BrowserRouter>
  );

  const heading = screen.getByText('Reserve a Table');

  expect(heading).toBeInTheDocument();
});
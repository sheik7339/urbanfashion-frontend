import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Cart from '../Cart';
import api from '../../api';

jest.mock('../../api');

const mockCartItems = [
  {
    id: 101,
    product: {
      id: 1,
      title: 'Test Product 1',
      image: 'http://test.com/1.jpg',
    },
    size: 'M',
    quantity: 2,
    price: 50.00, // Assuming price is per unit or total? The component calculates total as price * quantity, so this should be unit price.
  },
];

describe('Cart', () => {
  beforeEach(() => {
    api.get.mockResolvedValue({ data: mockCartItems });
  });

  test('renders cart items and calculates totals', async () => {
    render(
      <BrowserRouter>
        <Cart />
      </BrowserRouter>
    );

    // Wait for loading to finish
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument()); // Assuming Loader has role status or we wait for text

    expect(screen.getByText('Test Product 1')).toBeInTheDocument();
    // Subtotal: 50 * 2 = 100
    // Shipping: 5
    // Total: 105
    expect(screen.getByText('$100.00')).toBeInTheDocument(); // Subtotal
    expect(screen.getByText('$105.00')).toBeInTheDocument(); // Total
  });

  test('removes an item', async () => {
    api.delete.mockResolvedValue({});
    render(
      <BrowserRouter>
        <Cart />
      </BrowserRouter>
    );

    await waitFor(() => expect(screen.getByText('Test Product 1')).toBeInTheDocument());

    const removeButton = screen.getByText('Remove');
    fireEvent.click(removeButton);

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith('cart/101/');
    });
  });
});

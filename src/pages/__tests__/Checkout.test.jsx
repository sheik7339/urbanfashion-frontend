import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Checkout from '../Checkout';
import api from '../../api';

jest.mock('../../api');

const mockCartItems = [
  {
    product: { id: 1 },
    size: 'M',
    quantity: 1,
  },
];

const mockOrder = {
  id: 123,
  total_amount: 100.00,
};

describe('Checkout', () => {
  test('creates order and shows payment button', async () => {
    api.get.mockResolvedValue({ data: mockCartItems });
    api.post.mockResolvedValue({ data: mockOrder });

    render(
      <BrowserRouter>
        <Checkout />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('orders/', {
        items: [{ product: 1, size: 'M', quantity: 1 }],
      });
    });

    expect(screen.getByText('Order ID:')).toBeInTheDocument();
    expect(screen.getByText('123')).toBeInTheDocument();
    expect(screen.getByText('Pay with Razorpay')).toBeInTheDocument();
  });
});

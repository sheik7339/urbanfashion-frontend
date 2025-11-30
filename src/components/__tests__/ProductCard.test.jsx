import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductCard from '../ProductCard';
import api from '../../api';

// Mock the API
jest.mock('../../api');

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  image: 'http://test.com/image.jpg',
};

describe('ProductCard', () => {
  test('renders product information', () => {
    render(
      <BrowserRouter>
        <ProductCard product={mockProduct} />
      </BrowserRouter>
    );

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('src', 'http://test.com/image.jpg');
  });

  test('calls api.post when Add to Cart is clicked', async () => {
    api.post.mockResolvedValue({ data: {} });
    window.alert = jest.fn(); // Mock alert

    render(
      <BrowserRouter>
        <ProductCard product={mockProduct} />
      </BrowserRouter>
    );

    const addButton = screen.getByText('Add to Cart');
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('cart/', {
        product: 1,
        size: 'M',
        quantity: 1,
      });
    });
  });
});

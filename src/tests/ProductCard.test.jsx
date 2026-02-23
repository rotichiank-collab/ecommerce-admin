import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductCard from '../components/ProductCard';

describe('ProductCard Component', () => {
  const mockProduct = {
    id: 1,
    name: 'Vanilla Bean',
    description: 'Medium Roast, nutty flavor',
    origin: 'Colombia',
    price: 10.00,
  };

  it('should render product information', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument();
    expect(screen.getByText('Medium Roast, nutty flavor')).toBeInTheDocument();
    expect(screen.getByText('Colombia')).toBeInTheDocument();
    expect(screen.getByText('$10.00')).toBeInTheDocument();
  });

  it('should render edit button when onEdit is provided', () => {
    const mockOnEdit = vi.fn();
    render(<ProductCard product={mockProduct} onEdit={mockOnEdit} />);
    
    const editButton = screen.getByRole('button', { name: /edit/i });
    expect(editButton).toBeInTheDocument();
  });

  it('should call onEdit with product data when edit button is clicked', async () => {
    const mockOnEdit = vi.fn();
    const user = userEvent.setup();
    
    render(<ProductCard product={mockProduct} onEdit={mockOnEdit} />);
    
    const editButton = screen.getByRole('button', { name: /edit/i });
    await user.click(editButton);
    
    expect(mockOnEdit).toHaveBeenCalledWith(mockProduct);
  });

  it('should not render edit button when onEdit is not provided', () => {
    render(<ProductCard product={mockProduct} />);
    
    const editButton = screen.queryByRole('button', { name: /edit/i });
    expect(editButton).not.toBeInTheDocument();
  });

  it('should format price correctly', () => {
    const productWithHighPrice = {
      ...mockProduct,
      price: 15.5,
    };
    
    render(<ProductCard product={productWithHighPrice} />);
    expect(screen.getByText('$15.50')).toBeInTheDocument();
  });
});

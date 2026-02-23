import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductForm from '../components/ProductForm';

describe('ProductForm Component', () => {
  const mockProduct = {
    name: 'Test Coffee',
    description: 'A test coffee product',
    origin: 'Test Origin',
    price: '10.00',
  };

  it('should render all form fields', () => {
    render(
      <ProductForm 
        initialData={null}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        isLoading={false}
      />
    );
    
    expect(screen.getByLabelText(/product name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/origin/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
  });

  it('should populate form fields with initial data', () => {
    render(
      <ProductForm 
        initialData={mockProduct}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        isLoading={false}
      />
    );
    
    expect(screen.getByDisplayValue('Test Coffee')).toBeInTheDocument();
    expect(screen.getByDisplayValue('A test coffee product')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Test Origin')).toBeInTheDocument();
    expect(screen.getByDisplayValue('10.00')).toBeInTheDocument();
  });

  it('should call onSubmit with form data when form is submitted', async () => {
    const mockOnSubmit = vi.fn();
    const user = userEvent.setup();
    
    render(
      <ProductForm 
        initialData={null}
        onSubmit={mockOnSubmit}
        onCancel={vi.fn()}
        isLoading={false}
      />
    );
    
    await user.type(screen.getByLabelText(/product name/i), 'New Coffee');
    await user.type(screen.getByLabelText(/description/i), 'Amazing coffee');
    await user.type(screen.getByLabelText(/origin/i), 'Brazil');
    await user.type(screen.getByLabelText(/price/i), '15.99');
    
    const submitButton = screen.getByRole('button', { name: /save product/i });
    await user.click(submitButton);
    
    expect(mockOnSubmit).toHaveBeenCalledWith({
      name: 'New Coffee',
      description: 'Amazing coffee',
      origin: 'Brazil',
      price: 15.99,
    });
  });

  it('should call onCancel when cancel button is clicked', async () => {
    const mockOnCancel = vi.fn();
    const user = userEvent.setup();
    
    render(
      <ProductForm 
        initialData={null}
        onSubmit={vi.fn()}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );
    
    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);
    
    expect(mockOnCancel).toHaveBeenCalled();
  });

  it('should show validation errors when fields are empty', async () => {
    const mockOnSubmit = vi.fn();
    const user = userEvent.setup();
    
    render(
      <ProductForm 
        initialData={null}
        onSubmit={mockOnSubmit}
        onCancel={vi.fn()}
        isLoading={false}
      />
    );
    
    const submitButton = screen.getByRole('button', { name: /save product/i });
    await user.click(submitButton);
    
    expect(screen.getByText(/product name is required/i)).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('should disable submit button when loading', () => {
    render(
      <ProductForm 
        initialData={null}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        isLoading={true}
      />
    );
    
    const submitButton = screen.getByRole('button', { name: /saving/i });
    expect(submitButton).toBeDisabled();
  });
});

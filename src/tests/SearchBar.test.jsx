import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '../components/SearchBar';

describe('SearchBar Component', () => {
  it('should render search input', () => {
    const mockHandleChange = vi.fn();
    render(
      <SearchBar searchTerm="" onSearchChange={mockHandleChange} />
    );
    
    const input = screen.getByPlaceholderText(/search products/i);
    expect(input).toBeInTheDocument();
  });

  it('should call onSearchChange when input value changes', async () => {
    const mockHandleChange = vi.fn();
    const user = userEvent.setup();
    
    render(
      <SearchBar searchTerm="" onSearchChange={mockHandleChange} />
    );
    
    const input = screen.getByPlaceholderText(/search products/i);
    await user.type(input, 'coffee');
    
    expect(mockHandleChange).toHaveBeenCalled();
  });

  it('should display custom placeholder', () => {
    const mockHandleChange = vi.fn();
    render(
      <SearchBar 
        searchTerm="" 
        onSearchChange={mockHandleChange}
        placeholder="Custom search..."
      />
    );
    
    const input = screen.getByPlaceholderText('Custom search...');
    expect(input).toBeInTheDocument();
  });

  it('should display the search term value', () => {
    const mockHandleChange = vi.fn();
    render(
      <SearchBar searchTerm="test" onSearchChange={mockHandleChange} />
    );
    
    const input = screen.getByDisplayValue('test');
    expect(input).toBeInTheDocument();
  });
});

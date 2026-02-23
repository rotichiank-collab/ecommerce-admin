import { useState, useMemo } from 'react';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import { useCoffeeData } from '../hooks/useCoffeeData';
import '../styles/Shop.css';

function Shop() {
  const { coffees, loading, error } = useCoffeeData();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter coffees based on search term
  const filteredCoffees = useMemo(() => {
    return coffees.filter((coffee) =>
      coffee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coffee.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coffee.origin.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [coffees, searchTerm]);

  return (
    <div className="shop">
      <div className="shop-header">
        <h1>Shop</h1>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          placeholder="Search by name, description, or origin..."
        />
      </div>

      {loading && <p className="loading-message">Loading products...</p>}
      {error && <p className="error-message">Error: {error}</p>}

      {!loading && filteredCoffees.length === 0 && (
        <p className="no-results">
          {searchTerm
            ? 'No products found matching your search.'
            : 'No products available.'}
        </p>
      )}

      <div className="products-grid">
        {filteredCoffees.map((coffee) => (
          <ProductCard key={coffee.id} product={coffee} />
        ))}
      </div>
    </div>
  );
}

export default Shop;

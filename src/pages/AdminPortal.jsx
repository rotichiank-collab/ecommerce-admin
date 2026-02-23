import { useState } from 'react';
import ProductForm from '../components/ProductForm';
import ProductCard from '../components/ProductCard';
import { useCoffeeData } from '../hooks/useCoffeeData';
import '../styles/AdminPortal.css';

function AdminPortal() {
  const { coffees, loading, error, addCoffee, editCoffee, removeCoffee } =
    useCoffeeData();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingCoffee, setEditingCoffee] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleShowForm = () => {
    setEditingCoffee(null);
    setIsFormVisible(true);
    setMessage({ type: '', text: '' });
  };

  const handleEditCoffee = (coffee) => {
    setEditingCoffee(coffee);
    setIsFormVisible(true);
    setMessage({ type: '', text: '' });
  };

  const handleCancelForm = () => {
    setIsFormVisible(false);
    setEditingCoffee(null);
    setMessage({ type: '', text: '' });
  };

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);

    try {
      if (editingCoffee) {
        // Update existing coffee
        await editCoffee(editingCoffee.id, formData);
        setMessage({
          type: 'success',
          text: 'Product updated successfully!',
        });
      } else {
        // Create new coffee
        await addCoffee(formData);
        setMessage({
          type: 'success',
          text: 'Product added successfully!',
        });
      }

      setIsFormVisible(false);
      setEditingCoffee(null);

      // Clear message after 3 seconds
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (err) {
      setMessage({
        type: 'error',
        text: 'An error occurred. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCoffee = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const success = await removeCoffee(id);
      if (success) {
        setMessage({
          type: 'success',
          text: 'Product deleted successfully!',
        });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({
          type: 'error',
          text: 'Failed to delete product.',
        });
      }
    }
  };

  return (
    <div className="admin-portal">
      <h1>Admin Portal</h1>

      {message.text && (
        <div className={`message message-${message.type}`}>{message.text}</div>
      )}

      {!isFormVisible && (
        <button className="add-product-button" onClick={handleShowForm}>
          + Add New Product
        </button>
      )}

      {isFormVisible && (
        <div className="form-container">
          <h2>{editingCoffee ? 'Edit Product' : 'Add New Product'}</h2>
          <ProductForm
            initialData={editingCoffee}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
            isLoading={isSubmitting}
          />
        </div>
      )}

      <div className="admin-products-section">
        <h2>Products</h2>

        {loading && <p className="loading-message">Loading products...</p>}
        {error && <p className="error-message">Error: {error}</p>}

        {!loading && coffees.length === 0 && (
          <p className="no-products">No products available yet.</p>
        )}

        <div className="admin-products-grid">
          {coffees.map((coffee) => (
            <div key={coffee.id} className="admin-product-item">
              <ProductCard product={coffee} onEdit={handleEditCoffee} />
              <button
                className="delete-button"
                onClick={() => handleDeleteCoffee(coffee.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminPortal;

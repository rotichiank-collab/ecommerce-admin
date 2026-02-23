import '../styles/ProductCard.css';

function ProductCard({ product, onEdit }) {
  return (
    <div className="product-card">
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-origin">
        <strong>Origin:</strong> {product.origin}
      </p>
      <p className="product-price">
        <strong>${product.price.toFixed(2)}</strong>
      </p>
      {onEdit && (
        <button className="edit-button" onClick={() => onEdit(product)}>
          Edit
        </button>
      )}
    </div>
  );
}

export default ProductCard;

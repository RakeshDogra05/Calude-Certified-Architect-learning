import { PRODUCTS } from '../data/products';
import './Products.css';

export default function Products() {
  return (
    <>
      <h1>Products</h1>
      <div className="products-grid">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image" aria-hidden="true">
              {product.emoji}
            </div>
            <h2 className="product-name">{product.name}</h2>
            <p className="product-description">{product.description}</p>
            <div className="product-price">
              ₹{product.price} <span className="product-unit">{product.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

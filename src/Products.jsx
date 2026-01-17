import React from 'react';

 const Products=({ products, addToCart }) => {
  return (
  <section className="products">
  <h2>Products</h2>
  <div className="product-grid">
  {products.map(product => (
  <div key={product.id} className="product-card">
   <div className="product-image">{product.image}</div>
  <h3>{product.name}</h3>
    <p className="price">${product.price}</p>
<button onClick={() => addToCart(product)}>Add to Cart</button>

  </div>  ))}
     
   </div>
    </section>
  );
}
export default Products;
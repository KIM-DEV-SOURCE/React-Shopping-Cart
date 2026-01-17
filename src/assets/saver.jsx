
// هون الملف الخاص بالapp.jsx الدماغ 
import React, { useState } from 'react';
import Header from './Header';
import Products from './Products';
import Cart from './Cart';
import './App.css';



 const App=()=> {
  const [cart, setCart] = useState([]);
  const [products] = useState([
    { id: 1, name: 'Laptop', price: 999, image: '💻' },
    { id: 2, name: 'Phone', price: 599, image: '📱' },
    { id: 3, name: 'Headphones', price: 199, image: '🎧' },
    { id: 4, name: 'Watch', price: 299, image: '⌚' },
    { id: 5, name: 'Tablet', price: 449, image: '📱' },
    { id: 6, name: 'Camera', price: 799, image: '📷' },
  ]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
//

    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, qty } : item
      ));
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="app">
      <Header />
      <div className="container">
        <Products products={products} addToCart={addToCart} />
        <Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} total={total} />

        
      </div>
    </div>
  );
}
export default App;
// end of APP. jsx 




//الملف الخاص بالمنتجات 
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
          </div>
        ))}
      </div>
    </section>
  );
}
 //export default  Products

 // END OF PRODUCT FILE 



 //الملف الخاص بالكارت 
 import React from 'react';
 
  const  Cart=({ cart, removeFromCart, updateQty, total }) =>{
   return (
     <aside className="cart-section">
       <h2>🛒 Cart ({cart.length})</h2>
       {cart.length === 0 ? (
         <p className="empty">Your cart is empty</p>
       ) : (
         <>
           <div className="cart-items">
             {cart.map(item => (
               <div key={item.id} className="cart-item">
                 <div>
                   <h4>{item.name}</h4>
                   <p>${item.price}</p>
                 </div>
                 <div className="item-controls">
                   <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                   <span>{item.qty}</span>
                   <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                 </div>
                 <button 
                   className="remove-btn"
                   onClick={() => removeFromCart(item.id)}
                 >
                   ✕
                 </button>
               </div>
             ))}
           </div>
           <div className="cart-footer">
             <div className="total">
               <strong>Total: ${total.toFixed(2)}</strong>
             </div>
             <button className="checkout-btn">Checkout</button>
           </div>
         </>
       )}
     </aside>
   );
 }
// export default Cart

// END OF CART FILE 


//الملف الخاص ب الهيدر 
import React from 'react';
 const  Header=() =>{
  return (
    <header>
      <h1>🛍️ Shopping Store</h1>
    </header>
  );
}
//export default Header ;


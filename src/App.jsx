
import React, { useState,useEffect } from 'react';
import Header from './Header';
import Products from './Products';
import Cart from './Cart';
import './App.css';



 const App=()=> {
  const [cart, setCart] = useState(()=>{
    const saved=localStorage.getItem('carts')
    return saved ? JSON.parse(saved)  : []
  },[]);
  const [products] = useState([
    { id: 1, name: 'Laptop', price: 999, image: '💻' },
    { id: 2, name: 'Phone', price: 599, image: '📱' },
    { id: 3, name: 'Headphones', price: 199, image: '🎧' },
    { id: 4, name: 'Watch', price: 299, image: '⌚' },
    { id: 5, name: 'Tablet', price: 449, image: '📱' },
    { id: 6, name: 'Camera', price: 799, image: '📷' },
  ]);

  useEffect(()=>{
    localStorage.setItem('carts' , JSON.stringify(cart));
  })
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);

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
export default App ;
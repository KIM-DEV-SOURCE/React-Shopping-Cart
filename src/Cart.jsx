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
   onClick={() => removeFromCart(item.id)}> ✕ </button>
               </div> ))}  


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
 export default Cart ;
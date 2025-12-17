import React from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, decreaseQuantity, clearCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Carrito</h3>
        <p>El carrito está vacío.</p>
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <h3>Carrito</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {cart.map((item) => (
          <li key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <div>
              <strong>{item.name}</strong>
              <div style={{ fontSize: 13, color: "#666" }}>
                ${item.price} x {item.quantity}
              </div>
            </div>

            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <button onClick={() => decreaseQuantity(item.id)}>-</button>
              <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>

      <div style={{ borderTop: "1px solid #eee", paddingTop: 8, marginTop: 8 }}>
        <strong>Total: ${total}</strong>
      </div>

      <div style={{ marginTop: 8 }}>
        <button onClick={clearCart}>Vaciar carrito</button>
      </div>
    </div>
  );
}

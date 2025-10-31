// pages/cart.js
import styles from "../styles/Cart.module.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Link from "next/link";

export default function Cart() {
  const { cart, updateQty, removeFromCart, total, clearCart } = useContext(CartContext);

  return (
    <div className={styles.container}>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link href="/products" className={styles.shopNow}>
            Shop Products
          </Link>
        </div>
      ) : (
        <div className={styles.content}>
          <div className={styles.items}>
            {cart.map(item => (
              <div key={item.id} className={styles.item}>
                <img src={item.image} alt={item.name} />
                <div className={styles.meta}>
                  <h3>{item.name}</h3>
                  <p>${item.price}</p>
                  <div className={styles.controls}>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) => updateQty(item.id, parseInt(e.target.value || "1", 10))}
                    />
                    <button className={styles.remove} onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className={styles.summary}>
            <h3>Order Summary</h3>
            <p>Items: {cart.reduce((s, p) => s + (p.qty || 1), 0)}</p>
            <p className={styles.total}>Total: ${total.toFixed(2)}</p>
            <div className={styles.actions}>
              <Link href="/checkout" className={styles.checkoutBtn}>
                Proceed to Checkout
              </Link>
              <button className={styles.clear} onClick={clearCart}>Clear Cart</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

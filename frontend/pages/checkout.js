// pages/checkout.js
import styles from "../styles/Checkout.module.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useRouter } from "next/router";

export default function Checkout() {
  const { total, clearCart } = useContext(CartContext);
  const router = useRouter();

  function placeOrder(e) {
    e.preventDefault();
    // fake place order
    alert("Order placed successfully!");
    clearCart();
    router.push("/");
  }

  return (
    <div className={styles.container}>
      <h1>Checkout</h1>
      <form onSubmit={placeOrder} className={styles.form}>
        <div className={styles.row}>
          <label>Name</label>
          <input required />
        </div>
        <div className={styles.row}>
          <label>Email</label>
          <input type="email" required />
        </div>
        <div className={styles.row}>
          <label>Address</label>
          <textarea required rows="3" />
        </div>

        <div className={styles.summary}>
          <p>Order Total: <strong>${total.toFixed(2)}</strong></p>
        </div>

        <button className={styles.place} type="submit">Place Order</button>
      </form>
    </div>
  );
}

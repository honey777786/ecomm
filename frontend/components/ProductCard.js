import styles from "../styles/ProductCard.module.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Link from "next/link";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className={styles.card}>
      {/* ✅ Link using product.id */}
      <Link href={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} className={styles.img} />
      </Link>

      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>${product.price}</p>
        <div className={styles.actions}>
          <button
            className={styles.btn}
            onClick={() => addToCart({ ...product, qty: 1 })}
          >
            Add to Cart
          </button>

          {/* ✅ View Button */}
          <Link href={`/products/${product.id}`} className={styles.view}>
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

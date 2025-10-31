import Link from "next/link";
import styles from "../styles/Navbar.module.css";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const [isMounted, setIsMounted] = useState(false);

  // ensure client-side render only
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const count = cart.reduce((s, p) => s + (p.qty || 1), 0);

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <Link href="/" className={styles.logo}>ShopEase</Link>
      </div>

      <ul className={styles.navLinks}>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/products">Products</Link></li>
        <li>
          {/* render cart count only after client mounted */}
          <Link href="/cart">
            Cart ({isMounted ? count : 0})
          </Link>
        </li>
      </ul>
    </nav>
  );
}

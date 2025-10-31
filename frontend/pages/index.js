import Link from "next/link";
import ProductCard from "../components/ProductCard";
import styles from "../styles/Home.module.css";
import products from "../data/products";

export default function Home() {
  return (
    <main>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <h1>Welcome to ShopEase</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <Link href="/products" className={styles.shopBtn}>
            Shop Now
          </Link>
        </div>
      </header>

      <section className={styles.featured}>
        <h2>Featured Products</h2>
        <div className={styles.productsGrid}>
          {products.slice(0, 4).map((product, index) => (
            <ProductCard key={index} product={product} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}

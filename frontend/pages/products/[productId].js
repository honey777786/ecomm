
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/CartContext";
import products from "../../data/products";
import styles from "../../styles/ProductDetails.module.css";

export default function ProductDetails() {
  const router = useRouter();
  const { productId } = router.query;
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  // ✅ When router becomes ready, find the product
  useEffect(() => {
    if (router.isReady && productId) {
      const found = products.find((item) => String(item.id) === String(productId));
      setProduct(found);
    }
  }, [router.isReady, productId]);

  if (!router.isReady || !product) {
    return <p className={styles.loading}>Loading product details...</p>;
  }

  const handleAddToCart = () => {
    const qty = parseInt(document.getElementById("qty").value || "1", 10);
    addToCart({ ...product, qty });
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className={styles.container}>
      <img src={product.image} alt={product.name} className={styles.image} />
      <div className={styles.details}>
        <h1 className={styles.title}>{product.name}</h1>
        <p className={styles.price}>${product.price}</p>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.actions}>
          <label htmlFor="qty">Quantity:</label>
          <input type="number" id="qty" defaultValue={1} min={1} />
          <button onClick={handleAddToCart} className={styles.addToCartBtn}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

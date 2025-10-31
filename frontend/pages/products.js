import React, { useState, useContext } from "react";
import styles from "../styles/Products.module.css";
import productsData from "../data/products";
import { CartContext } from "../context/CartContext";
import Link from "next/link";

export default function ProductsPage() {
  const { addToCart } = useContext(CartContext);

  // ✅ States for filters
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState(null);

  const products = Array.isArray(productsData)
    ? productsData
    : productsData?.default || [];

  // ✅ Category filter handler
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // ✅ Price filter handler
  const handlePriceChange = (range) => {
    setSelectedPrice(range);
  };

  // ✅ Filter logic
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const matchPrice =
      !selectedPrice ||
      (selectedPrice === "under100" && product.price < 100) ||
      (selectedPrice === "100-200" &&
        product.price >= 100 &&
        product.price <= 200) ||
      (selectedPrice === "200plus" && product.price > 200);

    return matchCategory && matchPrice;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className={styles.container}>
      {/* Sidebar Filters */}
      <aside className={styles.sidebar}>
        <h3>Filter By</h3>

        <div className={styles.filterSection}>
          <h4>Category</h4>
          <label>
            <input
              type="checkbox"
              checked={selectedCategories.includes("Electronics")}
              onChange={() => handleCategoryChange("Electronics")}
            />{" "}
            Electronics
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedCategories.includes("Fashion")}
              onChange={() => handleCategoryChange("Fashion")}
            />{" "}
            Fashion
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedCategories.includes("Accessories")}
              onChange={() => handleCategoryChange("Accessories")}
            />{" "}
            Accessories
          </label>
        </div>

        <div className={styles.filterSection}>
          <h4>Price Range</h4>
          <label>
            <input
              type="radio"
              name="price"
              checked={selectedPrice === "under100"}
              onChange={() => handlePriceChange("under100")}
            />{" "}
            Under $100
          </label>
          <label>
            <input
              type="radio"
              name="price"
              checked={selectedPrice === "100-200"}
              onChange={() => handlePriceChange("100-200")}
            />{" "}
            $100 - $200
          </label>
          <label>
            <input
              type="radio"
              name="price"
              checked={selectedPrice === "200plus"}
              onChange={() => handlePriceChange("200plus")}
            />{" "}
            $200+
          </label>

          <button
            className={styles.clearBtn}
            onClick={() => {
              setSelectedCategories([]);
              setSelectedPrice(null);
            }}
          >
            Clear Filters
          </button>
        </div>
      </aside>

      {/* Product List */}
      <section className={styles.products}>
        <h2>All Products</h2>

        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p>${product.price}</p>
                <div className={styles.buttonGroup}>
                  <button
                    className={styles.addBtn}
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                  <Link href={`/products/${product.id}`}>
                    <button className={styles.viewBtn}>View</button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

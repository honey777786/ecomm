// components/Footer.js
import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
      <div className={styles.socials}>
        <a href="#" aria-label="facebook">Facebook</a>
        <a href="#" aria-label="instagram">Instagram</a>
        <a href="#" aria-label="twitter">Twitter</a>
      </div>
    </footer>
  );
}

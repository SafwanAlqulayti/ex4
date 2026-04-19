import { Link } from "react-router-dom";
import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { t, isAr } = useLang();
  const [wished, setWished] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleCart = (e) => {
    e.preventDefault();
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWish = (e) => {
    e.preventDefault();
    setWished((w) => !w);
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="card-image-wrap">
        <img
          src={product.image}
          alt={isAr ? product.nameAr : product.nameEn}
          className="card-img"
          loading="lazy"
        />
        <div className="card-overlay" />

        {(product.badge || discount) && (
          <div className="card-badges">
            {product.badge && (
              <span className="badge badge-primary">
                {t(product.badge, product.badgeAr)}
              </span>
            )}
            {discount && (
              <span className="badge badge-discount">-{discount}%</span>
            )}
          </div>
        )}

        <button
          className={`wish-btn ${wished ? "wished" : ""}`}
          onClick={handleWish}
          aria-label="Wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className="card-quick-actions">
          <button
            className={`cart-action-btn ${addedToCart ? "added" : ""}`}
            onClick={handleCart}
          >
            {addedToCart
              ? t("✓ Added", "✓ أضيف")
              : t("Add to Cart", "أضف للسلة")}
          </button>
        </div>
      </div>

      <div className="card-body">
        <div className="card-category">
          {t(product.category, product.categoryAr)}
        </div>
        <h3 className="card-name">
          {t(product.nameEn, product.nameAr)}
        </h3>
        <div className="card-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill={i < Math.floor(product.rating) ? "#f59e0b" : "none"}
                stroke="#f59e0b"
                strokeWidth="1.5"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
          <span className="rating-val">{product.rating}</span>
          <span className="rating-count">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="card-price">
          <span className="price-current">${product.price}</span>
          {product.originalPrice && (
            <span className="price-original">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

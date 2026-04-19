import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useLang } from "../context/LanguageContext";
import ProductCard from "../components/ProductCard";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const { t, isAr } = useLang();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [wished, setWished] = useState(false);

  if (!product) {
    return (
      <div className="not-found">
        <h2>{t("Product not found", "المنتج غير موجود")}</h2>
        <Link to="/products" className="back-btn">
          {t("← Back to Products", "← العودة إلى المنتجات")}
        </Link>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <div className="detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="breadcrumb-inner">
          <Link to="/">{t("Home", "الرئيسية")}</Link>
          <span>/</span>
          <Link to="/products">{t("Products", "المنتجات")}</Link>
          <span>/</span>
          <span className="crumb-current">{t(product.nameEn, product.nameAr)}</span>
        </div>
      </div>

      <div className="detail-container">
        <div className="detail-grid">
          {/* Images */}
          <div className="detail-images">
            <div className="main-image-wrap">
              <img
                src={product.images[selectedImage]}
                alt={t(product.nameEn, product.nameAr)}
                className="main-image"
              />
              {discount && <span className="detail-discount-badge">-{discount}%</span>}
            </div>
            {product.images.length > 1 && (
              <div className="image-thumbnails">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={`thumb-btn ${i === selectedImage ? "active" : ""}`}
                    onClick={() => setSelectedImage(i)}
                  >
                    <img src={img} alt={`View ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="detail-category">
              {t(product.category, product.categoryAr)}
            </div>

            <h1 className="detail-name">{t(product.nameEn, product.nameAr)}</h1>

            {/* Rating */}
            <div className="detail-rating">
              <div className="detail-stars">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={i < Math.floor(product.rating) ? "#f59e0b" : "none"}
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="detail-rating-val">{product.rating}</span>
              <span className="detail-reviews">
                ({product.reviews.toLocaleString()} {t("reviews", "تقييم")})
              </span>
              <span className={`stock-badge ${product.stock <= 5 ? "low" : "in"}`}>
                {product.stock <= 5
                  ? t(`Only ${product.stock} left!`, `${product.stock} فقط متبقي!`)
                  : t("In Stock", "متوفر")}
              </span>
            </div>

            {/* Price */}
            <div className="detail-price-wrap">
              <span className="detail-price">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="detail-original">${product.originalPrice}</span>
                  <span className="detail-save">
                    {t(`Save $${product.originalPrice - product.price}`, `وفر $${product.originalPrice - product.price}`)}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="detail-desc">
              {t(product.descriptionEn, product.descriptionAr)}
            </p>

            {/* Features */}
            <div className="detail-features">
              <h3>{t("Key Features", "الميزات الرئيسية")}</h3>
              <ul className="features-list">
                {(isAr ? product.features.ar : product.features.en).map((f, i) => (
                  <li key={i}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity + Actions */}
            <div className="detail-actions">
              <div className="quantity-control">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="qty-btn"
                >–</button>
                <span className="qty-val">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="qty-btn"
                >+</button>
              </div>

              <button
                className={`add-cart-btn ${addedToCart ? "added" : ""}`}
                onClick={handleAddToCart}
              >
                {addedToCart
                  ? t("✓ Added to Cart!", "✓ أضيف إلى السلة!")
                  : t("Add to Cart", "أضف إلى السلة")}
              </button>

              <button
                className={`wish-action-btn ${wished ? "wished" : ""}`}
                onClick={() => setWished((w) => !w)}
                aria-label="Wishlist"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            {/* SKU */}
            <p className="detail-sku">
              {t("SKU:", "الرمز:")} <strong>{product.sku}</strong>
            </p>

            {/* Trust badges */}
            <div className="trust-badges">
              {[
                { icon: "🔒", en: "Secure Checkout", ar: "دفع آمن" },
                { icon: "🚚", en: "Free Shipping", ar: "شحن مجاني" },
                { icon: "↩️", en: "30-day Returns", ar: "إرجاع 30 يوم" },
              ].map((b, i) => (
                <div key={i} className="trust-badge">
                  <span>{b.icon}</span>
                  <span>{t(b.en, b.ar)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="related-section">
            <h2 className="related-title">{t("Related Products", "منتجات ذات صلة")}</h2>
            <div className="related-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

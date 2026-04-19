import { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";
import { useLang } from "../context/LanguageContext";
import "./Products.css";

export default function Products() {
  const { t } = useLang();
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.nameEn.toLowerCase().includes(q) ||
          p.nameAr.includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [activeCategory, sortBy, searchQuery]);

  return (
    <div className="products-page">
      {/* Page header */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="section-label">{t("Browse", "تصفح")}</p>
          <h1>{t("All Products", "كل المنتجات")}</h1>
          <p className="page-hero-sub">
            {t(
              `${products.length} handpicked products for you`,
              `${products.length} منتج مختار بعناية لك`
            )}
          </p>
        </div>
      </div>

      <div className="products-page-container">
        {/* Controls */}
        <div className="products-controls">
          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder={t("Search products...", "ابحث عن منتجات...")}
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">{t("Sort by: Default", "الترتيب: افتراضي")}</option>
            <option value="price-asc">{t("Price: Low to High", "السعر: من الأقل للأعلى")}</option>
            <option value="price-desc">{t("Price: High to Low", "السعر: من الأعلى للأقل")}</option>
            <option value="rating">{t("Top Rated", "الأعلى تقييماً")}</option>
          </select>
        </div>

        {/* Categories */}
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`cat-tab ${activeCategory === cat.id ? "active" : ""}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {t(cat.nameEn, cat.nameAr)}
              <span className="tab-count">
                {cat.id === "all"
                  ? products.length
                  : products.filter((p) => p.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="results-count">
          {t(
            `Showing ${filtered.length} of ${products.length} products`,
            `عرض ${filtered.length} من ${products.length} منتج`
          )}
        </p>

        {filtered.length > 0 ? (
          <div className="products-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>{t("No products found", "لا توجد منتجات")}</h3>
            <p>{t("Try adjusting your search or filter.", "حاول تعديل البحث أو الفلتر.")}</p>
            <button
              className="cat-tab active"
              onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
            >
              {t("Clear filters", "مسح الفلاتر")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

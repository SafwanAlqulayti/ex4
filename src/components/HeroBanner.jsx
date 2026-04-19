import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { banners } from "../data/products";
import { useLang } from "../context/LanguageContext";
import "./HeroBanner.css";

export default function HeroBanner() {
  const { t, isAr } = useLang();
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (idx) => {
      if (animating) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent(idx);
        setAnimating(false);
      }, 300);
    },
    [animating]
  );

  const next = useCallback(() => goTo((current + 1) % banners.length), [current, goTo]);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  const banner = banners[current];

  return (
    <section className="hero-section">
      <div className={`hero-slide ${animating ? "fade-out" : "fade-in"}`}>
        <div className="hero-bg" style={{ background: banner.bg }} />
        <div className="hero-image-wrap">
          <img src={banner.image} alt="" className="hero-img" />
          <div className="hero-img-overlay" />
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            {t("New Collection", "مجموعة جديدة")}
          </div>
          <h1 className="hero-title">
            {t(banner.titleEn, banner.titleAr)}
          </h1>
          <p className="hero-subtitle">
            {t(banner.subtitleEn, banner.subtitleAr)}
          </p>
          <div className="hero-cta-group">
            <Link to="/products" className="cta-primary">
              {t(banner.ctaEn, banner.ctaAr)}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d={isAr ? "M19 12H5M12 5l-7 7 7 7" : "M5 12h14M12 5l7 7-7 7"} />
              </svg>
            </Link>
            <Link to="/about" className="cta-secondary">
              {t("Learn More", "اعرف المزيد")}
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">10K+</span>
              <span className="stat-label">{t("Products", "منتج")}</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">50K+</span>
              <span className="stat-label">{t("Customers", "عميل")}</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">4.9★</span>
              <span className="stat-label">{t("Rating", "تقييم")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="hero-controls">
        {banners.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <button className="hero-arrow prev" onClick={() => goTo((current - 1 + banners.length) % banners.length)} aria-label="Previous">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button className="hero-arrow next" onClick={next} aria-label="Next">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span>{t("Scroll", "مرر")}</span>
      </div>
    </section>
  );
}

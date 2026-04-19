import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import "./Footer.css";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">◈</span>
              <span>{t("LUXE", "لوكس")}</span>
              <span className="logo-dot">.</span>
            </Link>
            <p className="footer-tagline">
              {t(
                "Curating the finest products from around the world for the modern lifestyle.",
                "نختار أرقى المنتجات من حول العالم لأسلوب الحياة العصري."
              )}
            </p>
            <div className="social-links">
              {["twitter", "instagram", "facebook", "youtube"].map((s) => (
                <a key={s} href="#" className="social-link" aria-label={s}>
                  <div className="social-icon">{s[0].toUpperCase()}</div>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>{t("Shop", "تسوق")}</h4>
            <ul>
              <li><Link to="/products">{t("All Products", "كل المنتجات")}</Link></li>
              <li><a href="#">{t("Electronics", "إلكترونيات")}</a></li>
              <li><a href="#">{t("Accessories", "إكسسوارات")}</a></li>
              <li><a href="#">{t("New Arrivals", "وصل حديثاً")}</a></li>
              <li><a href="#">{t("Sale", "تخفيضات")}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t("Company", "الشركة")}</h4>
            <ul>
              <li><Link to="/about">{t("About Us", "من نحن")}</Link></li>

            </ul>
          </div>

          <div className="footer-col">
            <h4>{t("Support", "الدعم")}</h4>
            <ul>
              <li><a href="#">{t("Help Center", "مركز المساعدة")}</a></li>
              <li><a href="#">{t("Shipping", "الشحن")}</a></li>
              <li><a href="#">{t("Returns", "الإرجاع")}</a></li>
              <li><a href="#">{t("Contact Us", "اتصل بنا")}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 {t("LUXE Store. All rights reserved.", "متجر لوكس. جميع الحقوق محفوظة.")}</p>
          <div className="payment-badges">
            {["VISA", "MC", "PayPal", "Apple Pay"].map((p) => (
              <span key={p} className="payment-badge">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";
import { useLang } from "../context/LanguageContext";
import "./Home.css";

const features = [
  {
    icon: "🚀",
    titleEn: "Fast Delivery",
    titleAr: "توصيل سريع",
    descEn: "Free shipping on orders over $50. Delivered within 2-3 business days.",
    descAr: "شحن مجاني للطلبات فوق 50$. التوصيل خلال 2-3 أيام عمل.",
  },
  {
    icon: "🛡️",
    titleEn: "Secure Payment",
    titleAr: "دفع آمن",
    descEn: "256-bit SSL encryption. Your payment data is always protected.",
    descAr: "تشفير SSL 256 بت. بيانات الدفع الخاصة بك محمية دائماً.",
  },
  {
    icon: "🔄",
    titleEn: "Easy Returns",
    titleAr: "إرجاع سهل",
    descEn: "30-day hassle-free return policy. No questions asked.",
    descAr: "سياسة إرجاع مجانية لمدة 30 يوم. بدون أسئلة.",
  },
  {
    icon: "💬",
    titleEn: "24/7 Support",
    titleAr: "دعم 24/7",
    descEn: "Our team is always here to help. Chat, email, or call anytime.",
    descAr: "فريقنا دائماً هنا للمساعدة. تحدث أو راسل أو اتصل في أي وقت.",
  },
];

export default function Home() {
  const { t } = useLang();
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="home">
      <HeroBanner />

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <h3>{t(f.titleEn, f.titleAr)}</h3>
                  <p>{t(f.descEn, f.descAr)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">{t("Our Collection", "مجموعتنا")}</p>
              <h2 className="section-title">{t("Featured Products", "منتجات مميزة")}</h2>
            </div>
            <Link to="/products" className="view-all-link">
              {t("View All", "عرض الكل")}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Category filter */}
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`cat-tab ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {t(cat.nameEn, cat.nameAr)}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-section">
        <div className="container">
          <div className="promo-card">
            <div className="promo-text">
              <span className="promo-label">{t("Special Offer", "عرض خاص")}</span>
              <h2>{t("Get 20% Off Your First Order", "احصل على خصم 20% على طلبك الأول")}</h2>
              <p>
                {t(
                  "Sign up now and receive an exclusive discount code for your first purchase.",
                  "سجل الآن واحصل على كود خصم حصري لأول عملية شراء."
                )}
              </p>
              <div className="promo-input-row">
                <input
                  type="email"
                  placeholder={t("Enter your email", "أدخل بريدك الإلكتروني")}
                  className="promo-input"
                />
                <button className="promo-btn">
                  {t("Get Discount", "احصل على الخصم")}
                </button>
              </div>
            </div>
            <div className="promo-visual">
              <div className="promo-circle">
                <span className="promo-pct">20%</span>
                <span className="promo-off">{t("OFF", "خصم")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header center">
            <div>
              <p className="section-label">{t("What They Say", "ماذا يقولون")}</p>
              <h2 className="section-title">{t("Customer Reviews", "آراء العملاء")}</h2>
            </div>
          </div>
          <div className="testimonials-grid">
            {[
              {
                nameEn: "Mohammed Al-Farsi",
                nameAr: "محمد الفارسي",
                textEn: "Absolutely love the quality. The wireless headphones exceeded my expectations.",
                textAr: "أحب الجودة تماماً. تجاوزت السماعات اللاسلكية توقعاتي.",
                rating: 5,
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
              },
              {
                nameEn: "ali Al-Masri",
                nameAr: "علي ",
                textEn: "Fast delivery, beautiful packaging, and amazing product quality. Will shop again!",
                textAr: "توصيل سريع وتغليف جميل وجودة منتج رائعة. سأتسوق مجدداً!",
                rating: 5,
                avatar: "https://plus.unsplash.com/premium_vector-1728553012443-3cf619e7579d?q=80&w=1760&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                nameEn: "Khaled Ibrahim",
                nameAr: "خالد إبراهيم",
                textEn: "The best online shopping experience I've had. Customer support was exceptional.",
                textAr: "أفضل تجربة تسوق إلكتروني عشتها. كان دعم العملاء استثنائياً.",
                rating: 5,
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
              },
            ].map((r, i) => (
              <div key={i} className="testimonial-card">
                <div className="t-stars">
                  {"★".repeat(r.rating)}
                </div>
                <p className="t-text">"{t(r.textEn, r.textAr)}"</p>
                <div className="t-author">
                  <img src={r.avatar} alt={r.nameEn} className="t-avatar" />
                  <span className="t-name">{t(r.nameEn, r.nameAr)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useLang } from "../context/LanguageContext";
import { teamMembers } from "../data/products";
import "./About.css";

const values = [
  { icon: "✦", titleEn: "Quality First", titleAr: "الجودة أولاً", descEn: "Every product is hand-selected and tested to meet our high standards.", descAr: "كل منتج يتم اختياره وتجربته يدوياً لتلبية معاييرنا العالية." },
  { icon: "◈", titleEn: "Innovation", titleAr: "الابتكار", descEn: "We stay ahead of trends to bring you the latest in technology and design.", descAr: "نبقى في طليعة الاتجاهات لنقدم لك الأحدث في التكنولوجيا والتصميم." },
  { icon: "◎", titleEn: "Sustainability", titleAr: "الاستدامة", descEn: "Committed to eco-friendly practices and responsible sourcing.", descAr: "ملتزمون بالممارسات الصديقة للبيئة والمصادر المسؤولة." },
  { icon: "◉", titleEn: "Community", titleAr: "المجتمع", descEn: "Building a global community of like-minded customers and creators.", descAr: "بناء مجتمع عالمي من العملاء والمبدعين المتشابهين في التفكير." },
];

const milestones = [
  { year: "2018", titleEn: "Founded", titleAr: "التأسيس", descEn: "Started as a small curated boutique with 50 products.", descAr: "بدأنا كمتجر صغير منتقى بـ 50 منتجاً." },
  { year: "2020", titleEn: "Gone Digital", titleAr: "التحول الرقمي", descEn: "Launched our online platform, reaching customers worldwide.", descAr: "أطلقنا منصتنا الإلكترونية وتواصلنا مع عملاء حول العالم." },
  { year: "2022", titleEn: "50K Customers", titleAr: "50 ألف عميل", descEn: "Reached 50,000 satisfied customers across 30+ countries.", descAr: "وصلنا إلى 50,000 عميل راضٍ في أكثر من 30 دولة." },
  { year: "2025", titleEn: "Global Expansion", titleAr: "التوسع العالمي", descEn: "Expanding to new markets with 10,000+ products.", descAr: "التوسع في أسواق جديدة مع أكثر من 10,000 منتج." },
];

export default function About() {
  const { t } = useLang();

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <span className="about-label">{t("Our Story", "قصتنا")}</span>
          <h1>
            {t("We Curate the World's", "نختار أفضل")}{" "}
            <span className="highlight">{t("Finest Products", "منتجات العالم")}</span>
          </h1>
          <p>
            {t(
              "LUXE was born from a passion for quality and a belief that everyone deserves access to the world's best products, delivered with care and transparency.",
              "وُلد لوكس من شغف بالجودة واعتقاد بأن كل شخص يستحق الوصول إلى أفضل منتجات العالم، مقدمة بعناية وشفافية."
            )}
          </p>
          <div className="about-hero-stats">
            {[
              { num: "10K+", enLabel: "Products", arLabel: "منتج" },
              { num: "50K+", enLabel: "Customers", arLabel: "عميل" },
              { num: "30+", enLabel: "Countries", arLabel: "دولة" },
              { num: "4.9★", enLabel: "Avg Rating", arLabel: "متوسط التقييم" },
            ].map((s, i) => (
              <div key={i} className="about-stat">
                <span className="about-stat-num">{s.num}</span>
                <span className="about-stat-label">{t(s.enLabel, s.arLabel)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="about-hero-visual">
          <div className="hero-image-grid">
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80" alt="" className="grid-img tall" />
            <img src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&q=80" alt="" className="grid-img" />
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80" alt="" className="grid-img" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="about-container">
          <div className="section-center">
            <span className="about-label">{t("What We Stand For", "ما نمثله")}</span>
            <h2>{t("Our Core Values", "قيمنا الأساسية")}</h2>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{t(v.titleEn, v.titleAr)}</h3>
                <p>{t(v.descEn, v.descAr)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="about-container">
          <div className="section-center">
            <span className="about-label">{t("Our Journey", "رحلتنا")}</span>
            <h2>{t("Milestones", "المعالم")}</h2>
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}>
                <div className="timeline-card">
                  <span className="timeline-year">{m.year}</span>
                  <h3>{t(m.titleEn, m.titleAr)}</h3>
                  <p>{t(m.descEn, m.descAr)}</p>
                </div>
                <div className="timeline-dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="about-container">
          <div className="section-center">
            <span className="about-label">{t("Meet the Team", "تعرف على الفريق")}</span>
            <h2>{t("The People Behind LUXE", "الأشخاص خلف لوكس")}</h2>
          </div>
          <div className="team-grid">
            {teamMembers.map((m) => (
              <div key={m.id} className="team-card">
                <div className="team-img-wrap">
                  <img src={m.image} alt={m.nameEn} className="team-img" />
                  <div className="team-overlay">
                    <div className="team-social">
                      {["in", "tw"].map((s) => (
                        <a key={s} href="#" className="team-soc-btn">{s.toUpperCase()}</a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{t(m.nameEn, m.nameAr)}</h3>
                  <p>{t(m.roleEn, m.roleAr)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-section">
        <div className="about-container">
          <div className="contact-card">
            <h2>{t("Ready to Partner with Us?", "مستعد للتعاون معنا؟")}</h2>
            <p>
              {t(
                "Whether you're a brand, supplier, or customer — we'd love to hear from you.",
                "سواء كنت علامة تجارية أو مورداً أو عميلاً — يسعدنا سماعك."
              )}
            </p>
            <div className="contact-btns">
              <a href="mailto:hello@luxe.com" className="contact-btn-primary">
                {t("Get in Touch", "تواصل معنا")}
              </a>
              <a href="#" className="contact-btn-secondary">
                {t("View Catalog", "عرض الكتالوج")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

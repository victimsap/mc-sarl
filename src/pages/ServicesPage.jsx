import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  FaPalette, FaUsb, FaPrint, FaFire,
  FaArrowRight, FaCheckCircle, FaClock,
  FaShieldAlt, FaHandshake, FaStar
} from "react-icons/fa";

function ServicesPage() {

  const services = [
    {
      icon: <FaPalette size={48} />,
      titre: "Maquette CorelDRAW",
      desc: "Création de designs uniques et personnalisés sur CorelDRAW selon vos envies et besoins. Nos graphistes expérimentés traduisent votre vision en un design prêt pour l'impression.",
      details: [
        "Consultation personnalisée",
        "Révisions illimitées",
        "Fichiers sources fournis",
        "Formats HD disponibles",
      ],
      delai: "2-3 jours ouvrés",
    },
    {
      icon: <FaUsb size={48} />,
      titre: "Transfert USB",
      desc: "Transfert sécurisé de vos maquettes sur clé USB pour une gestion optimale de vos fichiers. Idéal pour conserver vos designs et les réutiliser facilement.",
      details: [
        "Clé USB fournie",
        "Formats multiples",
        "Sauvegarde sécurisée",
        "Compatible tous supports",
      ],
      delai: "24h après validation",
    },
    {
      icon: <FaPrint size={48} />,
      titre: "Impression Papier",
      desc: "Impression haute qualité de vos designs sur papier spécial pour préparer le transfert thermique. Résolution maximale pour des couleurs fidèles.",
      details: [
        "Papier transfert premium",
        "Couleurs éclatantes",
        "Résolution 1200 DPI",
        "Formats A4 à A0",
      ],
      delai: "1-2 jours ouvrés",
    },
    {
      icon: <FaFire size={48} />,
      titre: "Transfert à Chaud",
      desc: "Application thermique du design directement sur tissu pour un rendu professionnel et durable. Notre technique garantit une adhérence parfaite et des couleurs persistantes.",
      details: [
        "Résistant au lavage",
        "Couleurs durables",
        "Tous types de tissus",
        "Finition professionnelle",
      ],
      delai: "3-5 jours ouvrés",
    },
  ];

  const avantages = [
    { icon: <FaCheckCircle size={28} />, titre: "Qualité garantie", desc: "Chaque réalisation est contrôlée avant livraison." },
    { icon: <FaClock size={28} />, titre: "Délais respectés", desc: "Nous nous engageons à livrer dans les temps." },
    { icon: <FaShieldAlt size={28} />, titre: "Satisfaction client", desc: "Nous retravaillons jusqu'à votre entière satisfaction." },
    { icon: <FaHandshake size={28} />, titre: "Accompagnement", desc: "Un suivi personnalisé à chaque étape." },
  ];

  const tarifs = [
    {
      nom: "Essentiel",
      prix: "Sur devis",
      desc: "Pour les petits projets personnels",
      items: ["1 design CorelDRAW", "Transfert USB", "Impression papier", "Support 5 jours"],
      highlighted: false,
    },
    {
      nom: "Professionnel",
      prix: "Sur devis",
      desc: "Pour les entreprises et événements",
      items: ["3 designs CorelDRAW", "Transfert USB HD", "Impression papier premium", "Transfert à chaud", "Support prioritaire", "Révisions illimitées"],
      highlighted: true,
    },
    {
      nom: "Entreprise",
      prix: "Sur devis",
      desc: "Pour les grandes commandes",
      items: ["Designs illimités", "Livraison express", "Impression & transfert premium", "Gestionnaire dédié", "Support 24/7", "Tarifs dégressifs"],
      highlighted: false,
    },
  ];

  return (
    <div>
      <Navbar />

      {/* HERO */}
      <section style={{
        background: "linear-gradient(135deg, #1B254B, #2B3A6B)",
        minHeight: "40vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: "#fff",
        padding: "120px 8% 80px",
      }}>
        <div>
          <span className="section-tag" style={{ background: "rgba(255,255,255,0.1)", color: "#FBBF24", borderColor: "rgba(255,255,255,0.2)" }}>
            Ce que nous proposons
          </span>
          <h1 style={{ color: "#fff", marginTop: "16px", marginBottom: "20px" }}>
            Nos Services
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.8)", maxWidth: "600px", margin: "0 auto" }}>
            De la conception numérique à l'impression sur tissu, nous maîtrisons chaque étape de votre projet textile.
          </p>
        </div>
      </section>

      {/* SERVICES DÉTAILLÉS */}
      <section style={{ padding: "100px 8%", background: "#F0F2F8" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(27,37,75,0.08)", color: "#1B254B", borderColor: "rgba(27,37,75,0.2)" }}>
            Notre offre complète
          </span>
          <h2 style={{ color: "#1B254B" }}>Ce que nous faisons</h2>
          <p className="section-subtitle" style={{ color: "#6B7280" }}>
            Chaque service est pensé pour vous offrir le meilleur résultat.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "60px" }}>
          {services.map((s, i) => (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
              flexDirection: i % 2 === 0 ? "normal" : "reverse",
            }}>
              {/* Contenu */}
              <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <div style={{ color: "#FBBF24", marginBottom: "20px" }}>{s.icon}</div>
                <h3 style={{ color: "#1B254B", fontSize: "1.6rem", marginBottom: "16px" }}>{s.titre}</h3>
                <p style={{ color: "#6B7280", lineHeight: "1.8", marginBottom: "24px" }}>{s.desc}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
                  <FaClock size={16} color="#FBBF24" />
                  <span style={{ color: "#1B254B", fontWeight: "600", fontSize: "14px" }}>Délai : {s.delai}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {s.details.map((d, j) => (
                    <li key={j} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <FaCheckCircle size={14} color="#FBBF24" />
                      <span style={{ color: "#1B254B", fontSize: "14px" }}>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Visuel */}
              <div style={{
                order: i % 2 === 0 ? 2 : 1,
                background: "linear-gradient(135deg, #1B254B, #2B3A6B)",
                borderRadius: "16px",
                padding: "60px 40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "280px",
              }}>
                <div style={{ color: "#FBBF24", opacity: 0.9 }}>
                  {React.cloneElement(s.icon, { size: 100 })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AVANTAGES */}
      <section style={{ padding: "100px 8%", background: "#1E2D5A" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(255,255,255,0.1)", color: "#FBBF24", borderColor: "rgba(255,255,255,0.2)" }}>
            Pourquoi nous choisir
          </span>
          <h2 style={{ color: "#fff" }}>Nos Engagements</h2>
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.7)" }}>
            Nous nous engageons à vous offrir une expérience irréprochable.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "28px" }}>
          {avantages.map((a, i) => (
            <div key={i} style={{
              background: "#2B3A6B",
              padding: "36px 28px",
              borderRadius: "12px",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "all 0.3s ease",
            }}>
              <div style={{ color: "#FBBF24", marginBottom: "16px" }}>{a.icon}</div>
              <h4 style={{ color: "#fff", marginBottom: "10px" }}>{a.titre}</h4>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: "1.6" }}>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TARIFS */}
      <section style={{ padding: "100px 8%", background: "#F0F2F8" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(27,37,75,0.08)", color: "#1B254B", borderColor: "rgba(27,37,75,0.2)" }}>
            Nos formules
          </span>
          <h2 style={{ color: "#1B254B" }}>Tarifs & Formules</h2>
          <p className="section-subtitle" style={{ color: "#6B7280" }}>
            Des formules adaptées à chaque besoin. Contactez-nous pour un devis personnalisé.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "28px" }}>
          {tarifs.map((t, i) => (
            <div key={i} style={{
              background: t.highlighted ? "#1B254B" : "#fff",
              border: t.highlighted ? "2px solid #FBBF24" : "1px solid rgba(27,37,75,0.08)",
              borderRadius: "16px",
              padding: "40px 32px",
              textAlign: "center",
              boxShadow: t.highlighted ? "0 20px 60px rgba(27,37,75,0.3)" : "0 4px 20px rgba(27,37,75,0.08)",
              transform: t.highlighted ? "scale(1.04)" : "scale(1)",
              transition: "all 0.3s ease",
            }}>
              {t.highlighted && (
                <div style={{ background: "#FBBF24", color: "#1B254B", padding: "4px 16px", borderRadius: "50px", fontSize: "12px", fontWeight: "700", marginBottom: "20px", display: "inline-block" }}>
                  ⭐ RECOMMANDÉ
                </div>
              )}
              <h3 style={{ color: t.highlighted ? "#fff" : "#1B254B", fontSize: "1.4rem", marginBottom: "8px" }}>{t.nom}</h3>
              <p style={{ color: t.highlighted ? "rgba(255,255,255,0.7)" : "#6B7280", fontSize: "14px", marginBottom: "24px" }}>{t.desc}</p>
              <div style={{ fontSize: "1.8rem", fontWeight: "700", color: "#FBBF24", marginBottom: "28px" }}>{t.prix}</div>
              <ul style={{ listStyle: "none", padding: 0, marginBottom: "32px", textAlign: "left" }}>
                {t.items.map((item, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                    <FaCheckCircle size={14} color="#FBBF24" />
                    <span style={{ color: t.highlighted ? "rgba(255,255,255,0.85)" : "#1B254B", fontSize: "14px" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn" style={{
                background: t.highlighted ? "#FBBF24" : "#1B254B",
                color: t.highlighted ? "#1B254B" : "#fff",
                width: "100%",
                justifyContent: "center",
                borderRadius: "50px",
              }}>
                Demander un devis
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 8%", background: "#1E2D5A", textAlign: "center" }}>
        <h2 style={{ color: "#fff", marginBottom: "16px" }}>Un projet en tête ?</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "32px", fontSize: "17px" }}>
          Contactez-nous dès aujourd'hui pour discuter de votre projet et obtenir un devis gratuit.
        </p>
        <Link to="/contact" className="btn btn-primary">
          Obtenir un devis gratuit <FaArrowRight size={14} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-mc">MC</span><span className="brand-sarl"> SARL</span>
            </div>
            <p>La magie du textile, c'est MC SARL</p>
          </div>
          <div className="footer-links">
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/apropos">À Propos</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/realisations">Réalisations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>📍 Douala, Cameroun</p>
            <p>📞 +237 600 000 000</p>
            <p>✉️ contact@mcsarl.cm</p>
          </div>
          <div className="footer-social">
            <h4>Suivez-nous</h4>
            <div className="social-icons">
              <a href="#" className="social-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MC SARL — Tous droits réservés.</p>
        </div>
      </footer>

      <a href="https://wa.me/237673501902" target="_blank" rel="noreferrer" className="whatsapp-fixed" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}

export default ServicesPage;

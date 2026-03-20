import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  FaPalette, FaPrint, FaFire, FaUsers,
  FaBuilding, FaHeart, FaArrowRight, FaStar,
  FaFilter
} from "react-icons/fa";

function RealisationsPage() {
  const [filtre, setFiltre] = useState("Tous");

  const categories = ["Tous", "Mariage", "Corporate", "Associatif", "Événementiel", "Artistique"];

  const projets = [
    {
      icon: <FaHeart size={40} />,
      titre: "Pagnes de mariage — Famille Essomba",
      desc: "200 mètres de pagne personnalisé pour le mariage traditionnel de la famille Essomba. Motifs inspirés de la culture Beti.",
      categorie: "Mariage",
      annee: "2024",
      quantite: "200m",
    },
    {
      icon: <FaBuilding size={40} />,
      titre: "Uniformes — MTN Cameroun",
      desc: "Tenues personnalisées pour l'équipe commerciale de MTN lors d'une campagne promotionnelle nationale.",
      categorie: "Corporate",
      annee: "2024",
      quantite: "500 pièces",
    },
    {
      icon: <FaUsers size={40} />,
      titre: "Tenues — Association Femmes Unies",
      desc: "Pagnes identitaires pour les 120 membres de l'Association des Femmes Unies de Douala.",
      categorie: "Associatif",
      annee: "2023",
      quantite: "120 pièces",
    },
    {
      icon: <FaPalette size={40} />,
      titre: "Collection — Fête Nationale 2023",
      desc: "Série de pagnes en édition limitée pour la célébration de la Fête Nationale du Cameroun.",
      categorie: "Événementiel",
      annee: "2023",
      quantite: "300 pièces",
    },
    {
      icon: <FaPrint size={40} />,
      titre: "Broderies — Hôtel Akwa Palace",
      desc: "Tenues personnalisées pour le personnel de l'Hôtel Akwa Palace avec broderies et logos.",
      categorie: "Corporate",
      annee: "2023",
      quantite: "80 pièces",
    },
    {
      icon: <FaFire size={40} />,
      titre: "Pagnes — Mariage Bamiléké",
      desc: "Création de pagnes traditionnels Bamiléké avec motifs géométriques colorés pour une famille de Bafoussam.",
      categorie: "Mariage",
      annee: "2024",
      quantite: "150m",
    },
    {
      icon: <FaPalette size={40} />,
      titre: "Art textile — Galerie de Douala",
      desc: "Œuvres textiles artistiques exposées à la Galerie des Arts de Douala. Une fusion entre tradition et modernité.",
      categorie: "Artistique",
      annee: "2023",
      quantite: "15 œuvres",
    },
    {
      icon: <FaBuilding size={40} />,
      titre: "Uniformes — Groupe Scolaire Lumière",
      desc: "Tenues scolaires personnalisées pour les 400 élèves du Groupe Scolaire Lumière de Douala.",
      categorie: "Corporate",
      annee: "2024",
      quantite: "400 pièces",
    },
    {
      icon: <FaUsers size={40} />,
      titre: "Pagnes — Congrès des Chefs",
      desc: "Tenues officielles pour le Congrès Annuel des Chefs Traditionnels du Littoral.",
      categorie: "Événementiel",
      annee: "2024",
      quantite: "60 pièces",
    },
  ];

  const projetsFiltres = filtre === "Tous"
    ? projets
    : projets.filter(p => p.categorie === filtre);

  const stats = [
    { nb: "50+", label: "Projets en 2024" },
    { nb: "1000+", label: "Pagnes créés" },
    { nb: "9", label: "Catégories de projets" },
    { nb: "100%", label: "Clients satisfaits" },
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
            Notre portfolio
          </span>
          <h1 style={{ color: "#fff", marginTop: "16px", marginBottom: "20px" }}>
            Nos Réalisations
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.8)", maxWidth: "600px", margin: "0 auto" }}>
            Découvrez nos créations les plus marquantes à travers des projets variés et inspirants.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: "60px 8%", background: "#1E2D5A" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "28px", textAlign: "center" }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: "2.5rem", fontWeight: "700", color: "#FBBF24" }}>{s.nb}</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FILTRES + PROJETS */}
      <section style={{ padding: "100px 8%", background: "#F0F2F8" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(27,37,75,0.08)", color: "#1B254B", borderColor: "rgba(27,37,75,0.2)" }}>
            Tous nos projets
          </span>
          <h2 style={{ color: "#1B254B" }}>Portfolio complet</h2>
          <p className="section-subtitle" style={{ color: "#6B7280" }}>
            Filtrez par catégorie pour explorer nos réalisations.
          </p>
        </div>

        {/* FILTRES */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginBottom: "48px" }}>
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setFiltre(cat)}
              style={{
                padding: "10px 24px",
                borderRadius: "50px",
                border: "none",
                cursor: "pointer",
                background: filtre === cat ? "#1B254B" : "#fff",
                color: filtre === cat ? "#FBBF24" : "#1B254B",
                fontWeight: "600",
                fontSize: "14px",
                boxShadow: "0 2px 8px rgba(27,37,75,0.1)",
                transition: "all 0.3s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRILLE PROJETS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "28px" }}>
          {projetsFiltres.map((p, i) => (
            <div key={i} style={{
              background: "#fff",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(27,37,75,0.08)",
              border: "1px solid rgba(27,37,75,0.06)",
              transition: "all 0.3s ease",
            }}>
              {/* Visuel */}
              <div style={{
                background: "linear-gradient(135deg, #1B254B, #2B3A6B)",
                padding: "48px 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FBBF24",
              }}>
                {p.icon}
              </div>
              {/* Contenu */}
              <div style={{ padding: "28px 24px" }}>
                <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
                  <span style={{ background: "rgba(27,37,75,0.08)", color: "#1B254B", padding: "4px 12px", borderRadius: "50px", fontSize: "12px", fontWeight: "600" }}>
                    {p.categorie}
                  </span>
                  <span style={{ background: "rgba(251,191,36,0.15)", color: "#B45309", padding: "4px 12px", borderRadius: "50px", fontSize: "12px", fontWeight: "600" }}>
                    {p.annee}
                  </span>
                </div>
                <h4 style={{ color: "#1B254B", marginBottom: "10px", fontSize: "16px", lineHeight: "1.4" }}>{p.titre}</h4>
                <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: "1.7", marginBottom: "16px" }}>{p.desc}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <FaStar size={14} color="#FBBF24" />
                  <span style={{ color: "#1B254B", fontSize: "13px", fontWeight: "600" }}>Quantité : {p.quantite}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 8%", background: "#1E2D5A", textAlign: "center" }}>
        <h2 style={{ color: "#fff", marginBottom: "16px" }}>Votre projet sera notre prochaine réalisation</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "32px", fontSize: "17px" }}>
          Contactez-nous pour discuter de votre projet et obtenir un devis gratuit.
        </p>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/contact" className="btn btn-primary">
            Démarrer mon projet <FaArrowRight size={14} />
          </Link>
          <Link to="/services" className="btn" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)" }}>
            Voir nos services
          </Link>
        </div>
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

export default RealisationsPage;

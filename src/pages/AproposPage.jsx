import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  FaLeaf, FaHandshake, FaStar, FaUsers,
  FaAward, FaHeart, FaArrowRight, FaCheckCircle,
  FaLinkedin, FaEnvelope
} from "react-icons/fa";

function AproposPage() {
  const valeurs = [
    {
      icon: <FaLeaf size={32} />,
      titre: "Excellence",
      desc: "Chaque pagne est conçu avec le plus grand soin pour garantir une qualité irréprochable.",
    },
    {
      icon: <FaHandshake size={32} />,
      titre: "Proximité",
      desc: "Nous construisons des relations durables avec nos clients basées sur la confiance et l'écoute.",
    },
    {
      icon: <FaHeart size={32} />,
      titre: "Passion",
      desc: "Le textile africain est notre passion. Nous mettons tout notre cœur dans chaque création.",
    },
    {
      icon: <FaAward size={32} />,
      titre: "Innovation",
      desc: "Nous allions tradition et modernité pour créer des pagnes qui se démarquent.",
    },
  ];

  const equipe = [
    {
      nom: "Emmanuel MBARGA",
      poste: "Directeur Général",
      desc: "Fondateur de MC SARL, Emmanuel possède plus de 10 ans d'expérience dans le textile africain et la conception numérique.",
      initiale: "E",
    },
    {
      nom: "Christelle NKOMO",
      poste: "Directrice Artistique",
      desc: "Spécialiste en design textile, Christelle supervise la création de toutes les maquettes et garantit l'identité visuelle de chaque pagne.",
      initiale: "C",
    },
    {
      nom: "Boris ATANGA",
      poste: "Responsable Production",
      desc: "Expert en impression thermique, Boris assure la qualité de chaque transfert du design sur tissu.",
      initiale: "B",
    },
    {
      nom: "Sandra FOUDA",
      poste: "Responsable Commerciale",
      desc: "Sandra gère les relations clients et s'assure que chaque commande est livrée dans les délais avec un sourire.",
      initiale: "S",
    },
  ];

  const etapes = [
    { num: "01", titre: "Consultation", desc: "Nous discutons de votre projet et de vos besoins spécifiques." },
    { num: "02", titre: "Conception", desc: "Notre équipe crée votre maquette sur CorelDRAW." },
    { num: "03", titre: "Validation", desc: "Vous validez le design avant la production." },
    { num: "04", titre: "Impression", desc: "Transfert thermique professionnel sur tissu de qualité." },
    { num: "05", titre: "Livraison", desc: "Votre commande livrée dans les délais convenus." },
  ];

  return (
    <div>
      <Navbar />

      {/* HERO APROPOS */}
      <section className="page-hero" style={{
        background: "linear-gradient(135deg, #1B254B, #2B3A6B)",
        minHeight: "40vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: "#fff",
        paddingTop: "80px",
        padding: "80px 8% 60px",
      }}>
        <div>
          <span className="section-tag" style={{ background: "rgba(255,255,255,0.1)", color: "#FBBF24", borderColor: "rgba(255,255,255,0.2)" }}>
            Notre histoire
          </span>
          <h1 style={{ color: "#fff", marginTop: "16px", marginBottom: "20px" }}>
            À Propos de MC SARL
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.8)", maxWidth: "600px", margin: "0 auto" }}>
            Depuis plus de 5 ans, nous créons des pagnes personnalisés qui racontent votre histoire.
          </p>
        </div>
      </section>

      {/* NOTRE HISTOIRE */}
      <section style={{ padding: "100px 8%", background: "#F0F2F8" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <div>
            <span className="section-tag" style={{ background: "rgba(27,37,75,0.08)", color: "#1B254B", borderColor: "rgba(27,37,75,0.2)" }}>
              Qui sommes-nous
            </span>
            <h2 style={{ color: "#1B254B", margin: "16px 0 24px" }}>
              MC SARL, l'art du pagne personnalisé
            </h2>
            <p style={{ color: "#6B7280", marginBottom: "16px", lineHeight: "1.8" }}>
              Fondée à Douala au Cameroun, MC SARL est une structure spécialisée dans la confection
              de pagnes personnalisés haut de gamme. Nous combinons la richesse des traditions
              textiles africaines avec les technologies modernes d'impression numérique.
            </p>
            <p style={{ color: "#6B7280", marginBottom: "16px", lineHeight: "1.8" }}>
              Notre savoir-faire repose sur une maîtrise complète du processus : de la création
              de la maquette sur CorelDRAW jusqu'au transfert thermique sur tissu, en passant par
              la sélection rigoureuse des matières premières.
            </p>
            <p style={{ color: "#6B7280", marginBottom: "32px", lineHeight: "1.8" }}>
              Chaque pagne que nous créons est unique, porteur d'identité, de culture et d'élégance.
              Que ce soit pour un mariage, un événement d'entreprise ou une association, nous donnons
              vie à vos idées avec passion et précision.
            </p>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              {[
                { nb: "500+", label: "Clients satisfaits" },
                { nb: "1000+", label: "Pagnes créés" },
                { nb: "5+", label: "Ans d'expérience" },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "2rem", fontWeight: "700", color: "#1B254B" }}>{s.nb}</div>
                  <div style={{ fontSize: "13px", color: "#6B7280" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { icon: <FaCheckCircle color="#FBBF24" size={20} />, texte: "Designs 100% personnalisés selon vos souhaits" },
              { icon: <FaCheckCircle color="#FBBF24" size={20} />, texte: "Matières premières de haute qualité sélectionnées avec soin" },
              { icon: <FaCheckCircle color="#FBBF24" size={20} />, texte: "Techniques d'impression thermique professionnelles" },
              { icon: <FaCheckCircle color="#FBBF24" size={20} />, texte: "Livraison dans les délais convenus garantie" },
              { icon: <FaCheckCircle color="#FBBF24" size={20} />, texte: "Accompagnement personnalisé tout au long du processus" },
              { icon: <FaCheckCircle color="#FBBF24" size={20} />, texte: "Tarifs adaptés à tous les budgets" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px", background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(27,37,75,0.08)" }}>
                {item.icon}
                <span style={{ color: "#1B254B", fontSize: "15px" }}>{item.texte}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOS VALEURS */}
      <section style={{ padding: "100px 8%", background: "#1E2D5A" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(255,255,255,0.1)", color: "#FBBF24", borderColor: "rgba(255,255,255,0.2)" }}>
            Ce qui nous guide
          </span>
          <h2 style={{ color: "#fff" }}>Nos Valeurs</h2>
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.7)" }}>
            Les principes qui guident chacune de nos actions au quotidien.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "28px" }}>
          {valeurs.map((v, i) => (
            <div key={i} style={{
              background: "#2B3A6B",
              padding: "40px 28px",
              borderRadius: "12px",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "all 0.3s ease",
            }}>
              <div style={{ color: "#FBBF24", marginBottom: "20px" }}>{v.icon}</div>
              <h3 style={{ color: "#fff", marginBottom: "12px" }}>{v.titre}</h3>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", lineHeight: "1.7" }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NOTRE PROCESSUS */}
      <section style={{ padding: "100px 8%", background: "#F0F2F8" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(27,37,75,0.08)", color: "#1B254B", borderColor: "rgba(27,37,75,0.2)" }}>
            Comment ça marche
          </span>
          <h2 style={{ color: "#1B254B" }}>Notre Processus</h2>
          <p className="section-subtitle" style={{ color: "#6B7280" }}>
            De votre idée à votre pagne en 5 étapes simples.
          </p>
        </div>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
          {etapes.map((e, i) => (
            <div key={i} style={{
              background: "#fff",
              padding: "32px 24px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 20px rgba(27,37,75,0.08)",
              flex: "1",
              minWidth: "160px",
              maxWidth: "200px",
              position: "relative",
            }}>
              <div style={{
                width: "48px", height: "48px",
                background: "#1B254B", color: "#FBBF24",
                borderRadius: "50%", display: "flex",
                alignItems: "center", justifyContent: "center",
                fontWeight: "700", fontSize: "16px",
                margin: "0 auto 16px",
              }}>{e.num}</div>
              <h4 style={{ color: "#1B254B", marginBottom: "8px" }}>{e.titre}</h4>
              <p style={{ color: "#6B7280", fontSize: "13px", lineHeight: "1.6" }}>{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ÉQUIPE */}
      <section style={{ padding: "100px 8%", background: "#1E2D5A" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(255,255,255,0.1)", color: "#FBBF24", borderColor: "rgba(255,255,255,0.2)" }}>
            Les visages de MC SARL
          </span>
          <h2 style={{ color: "#fff" }}>Notre Équipe</h2>
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.7)" }}>
            Des professionnels passionnés à votre service.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "28px" }}>
          {equipe.map((m, i) => (
            <div key={i} style={{
              background: "#2B3A6B",
              borderRadius: "12px",
              padding: "36px 28px",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "all 0.3s ease",
            }}>
              <div style={{
                width: "80px", height: "80px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #FBBF24, #F59E0B)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "32px", fontWeight: "700", color: "#1B254B",
                margin: "0 auto 20px",
              }}>
                {m.initiale}
              </div>
              <h3 style={{ color: "#fff", marginBottom: "6px", fontSize: "18px" }}>{m.nom}</h3>
              <p style={{ color: "#FBBF24", fontSize: "13px", fontWeight: "600", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>
                {m.poste}
              </p>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px", lineHeight: "1.7" }}>{m.desc}</p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "20px" }}>
                <a href="#" style={{ color: "rgba(255,255,255,0.5)", transition: "color 0.2s" }}>
                  <FaLinkedin size={20} />
                </a>
                <a href="#" style={{ color: "rgba(255,255,255,0.5)", transition: "color 0.2s" }}>
                  <FaEnvelope size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 8%",
        background: "#F0F2F8",
        textAlign: "center",
      }}>
        <h2 style={{ color: "#1B254B", marginBottom: "16px" }}>Prêt à créer votre pagne ?</h2>
        <p style={{ color: "#6B7280", marginBottom: "32px", fontSize: "17px" }}>
          Contactez-nous dès aujourd'hui pour discuter de votre projet.
        </p>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/contact" className="btn btn-primary">
            Nous contacter <FaArrowRight size={14} />
          </Link>
          <Link to="/services" className="btn" style={{ background: "#1B254B", color: "#fff" }}>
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
              <a href="#" className="social-icon"><FaUsers size={18} /></a>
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

export default AproposPage;

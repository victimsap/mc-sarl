import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope,
  FaClock, FaWhatsapp, FaFacebook,
  FaLinkedin, FaArrowRight, FaCheckCircle
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
emailjs.init("zadox63PODLcn1-e6");

function ContactPage() {
  const [formData, setFormData] = useState({
    nom: "", email: "", telephone: "", sujet: "", message: ""
  });
  const [envoye, setEnvoye] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.send(
      "service_nhtypgz",
      "template_7lode7h",
      {
        nom: formData.nom,
        email: formData.email,
        telephone: formData.telephone,
        sujet: formData.sujet,
        message: formData.message,
      },
      "zadox63PODLcn1-e6"
    )
      .then(() => {
        setEnvoye(true);
        setTimeout(() => setEnvoye(false), 4000);
        setFormData({ nom: "", email: "", telephone: "", sujet: "", message: "" });
      })
      .catch(() => {
        alert("❌ Une erreur est survenue. Veuillez réessayer.");
      });
  };

  const infos = [
    {
      icon: <FaMapMarkerAlt size={24} />,
      titre: "Adresse",
      lignes: ["Quartier Akwa, Rue des Artisans", "Douala, Cameroun"],
    },
    {
      icon: <FaPhone size={24} />,
      titre: "Téléphone",
      lignes: ["+237 600 000 000", "+237 699 000 000"],
    },
    {
      icon: <FaEnvelope size={24} />,
      titre: "Email",
      lignes: ["contact@mcsarl.cm", "devis@mcsarl.cm"],
    },
    {
      icon: <FaClock size={24} />,
      titre: "Horaires",
      lignes: ["Lun - Ven : 8h00 - 18h00", "Sam : 9h00 - 15h00"],
    },
  ];

  const sujets = [
    "Demande de devis",
    "Commande de pagnes",
    "Renseignements sur les services",
    "Suivi de commande",
    "Partenariat",
    "Autre",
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
            Parlons de votre projet
          </span>
          <h1 style={{ color: "#fff", marginTop: "16px", marginBottom: "20px" }}>
            Contactez-nous
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.8)", maxWidth: "600px", margin: "0 auto" }}>
            Notre équipe est disponible pour répondre à toutes vos questions et vous accompagner dans votre projet.
          </p>
        </div>
      </section>

      {/* INFOS + FORMULAIRE */}
      <section style={{ padding: "100px 8%", background: "#F0F2F8" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "80px", alignItems: "start" }}>

          {/* INFOS CONTACT */}
          <div>
            <span className="section-tag" style={{ background: "rgba(27,37,75,0.08)", color: "#1B254B", borderColor: "rgba(27,37,75,0.2)" }}>
              Nos coordonnées
            </span>
            <h2 style={{ color: "#1B254B", margin: "16px 0 24px", fontSize: "1.8rem" }}>
              On est là pour vous
            </h2>
            <p style={{ color: "#6B7280", lineHeight: "1.8", marginBottom: "40px" }}>
              N'hésitez pas à nous contacter pour toute question concernant nos services,
              une commande ou un devis personnalisé. Nous répondons sous 24h.
            </p>

            {/* CARTES INFOS */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
              {infos.map((info, i) => (
                <div key={i} style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "16px",
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(27,37,75,0.06)",
                }}>
                  <div style={{
                    background: "#1B254B",
                    color: "#FBBF24",
                    width: "48px", height: "48px",
                    borderRadius: "12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    {info.icon}
                  </div>
                  <div>
                    <h4 style={{ color: "#1B254B", marginBottom: "6px", fontSize: "15px" }}>{info.titre}</h4>
                    {info.lignes.map((l, j) => (
                      <p key={j} style={{ color: "#6B7280", fontSize: "14px", margin: 0 }}>{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* RÉSEAUX SOCIAUX */}
            <div>
              <h4 style={{ color: "#1B254B", marginBottom: "16px", fontSize: "15px" }}>Suivez-nous</h4>
              <div style={{ display: "flex", gap: "12px" }}>
                <a href="#" style={{
                  width: "44px", height: "44px", borderRadius: "50%",
                  background: "#1B254B", color: "#FBBF24",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.3s ease",
                }}>
                  <FaWhatsapp size={20} />
                </a>
                <a href="#" style={{
                  width: "44px", height: "44px", borderRadius: "50%",
                  background: "#1B254B", color: "#FBBF24",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.3s ease",
                }}>
                  <FaFacebook size={20} />
                </a>
                <a href="#" style={{
                  width: "44px", height: "44px", borderRadius: "50%",
                  background: "#1B254B", color: "#FBBF24",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.3s ease",
                }}>
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* FORMULAIRE */}
          <div style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "48px 40px",
            boxShadow: "0 8px 32px rgba(27,37,75,0.10)",
          }}>
            <h3 style={{ color: "#1B254B", marginBottom: "8px", fontSize: "1.4rem" }}>
              Envoyez-nous un message
            </h3>
            <p style={{ color: "#6B7280", marginBottom: "32px", fontSize: "15px" }}>
              Remplissez le formulaire et nous vous répondrons sous 24h.
            </p>

            {envoye && (
              <div style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "12px",
                padding: "16px",
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}>
                <FaCheckCircle color="#16a34a" size={20} />
                <span style={{ color: "#16a34a", fontWeight: "600" }}>
                  Message envoyé ! Nous vous répondrons bientôt.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", color: "#1B254B", fontWeight: "600", fontSize: "14px", marginBottom: "8px" }}>
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    placeholder="Jean Dupont"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    required
                    style={{
                      width: "100%", padding: "14px 18px",
                      border: "1.5px solid rgba(27,37,75,0.2)",
                      borderRadius: "10px", fontSize: "15px",
                      color: "#1B254B", background: "#F0F2F8",
                      outline: "none", boxSizing: "border-box",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", color: "#1B254B", fontWeight: "600", fontSize: "14px", marginBottom: "8px" }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="jean@exemple.cm"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    style={{
                      width: "100%", padding: "14px 18px",
                      border: "1.5px solid rgba(27,37,75,0.2)",
                      borderRadius: "10px", fontSize: "15px",
                      color: "#1B254B", background: "#F0F2F8",
                      outline: "none", boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", color: "#1B254B", fontWeight: "600", fontSize: "14px", marginBottom: "8px" }}>
                  Téléphone
                </label>
                <input
                  type="tel"
                  placeholder="+237 600 000 000"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  style={{
                    width: "100%", padding: "14px 18px",
                    border: "1.5px solid rgba(27,37,75,0.2)",
                    borderRadius: "10px", fontSize: "15px",
                    color: "#1B254B", background: "#F0F2F8",
                    outline: "none", boxSizing: "border-box",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", color: "#1B254B", fontWeight: "600", fontSize: "14px", marginBottom: "8px" }}>
                  Sujet *
                </label>
                <select
                  value={formData.sujet}
                  onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                  required
                  style={{
                    width: "100%", padding: "14px 18px",
                    border: "1.5px solid rgba(27,37,75,0.2)",
                    borderRadius: "10px", fontSize: "15px",
                    color: "#1B254B", background: "#F0F2F8",
                    outline: "none", boxSizing: "border-box",
                  }}
                >
                  <option value="">Choisissez un sujet</option>
                  {sujets.map((s, i) => (
                    <option key={i} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: "block", color: "#1B254B", fontWeight: "600", fontSize: "14px", marginBottom: "8px" }}>
                  Message *
                </label>
                <textarea
                  placeholder="Décrivez votre projet en détail..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  style={{
                    width: "100%", padding: "14px 18px",
                    border: "1.5px solid rgba(27,37,75,0.2)",
                    borderRadius: "10px", fontSize: "15px",
                    color: "#1B254B", background: "#F0F2F8",
                    outline: "none", resize: "vertical",
                    boxSizing: "border-box", fontFamily: "inherit",
                  }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ justifyContent: "center", marginTop: "8px" }}>
                Envoyer le message <FaArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "100px 8%", background: "#1E2D5A" }}>
        <div className="section-header">
          <span className="section-tag" style={{ background: "rgba(255,255,255,0.1)", color: "#FBBF24", borderColor: "rgba(255,255,255,0.2)" }}>
            Questions fréquentes
          </span>
          <h2 style={{ color: "#fff" }}>FAQ</h2>
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.7)" }}>
            Les réponses aux questions les plus fréquentes.
          </p>
        </div>
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px" }}>
          {[
            { q: "Quel est le délai de livraison ?", r: "En général 3 à 7 jours ouvrés selon la complexité de votre commande." },
            { q: "Quelle est la commande minimum ?", r: "Nous acceptons les commandes à partir d'un mètre de tissu personnalisé." },
            { q: "Puis-je voir un aperçu avant la production ?", r: "Absolument ! Nous vous envoyons la maquette pour validation avant toute impression." },
            { q: "Livrez-vous en dehors de Douala ?", r: "Oui, nous livrons partout au Cameroun et dans certains pays d'Afrique centrale." },
          ].map((faq, i) => (
            <div key={i} style={{
              background: "#2B3A6B",
              borderRadius: "12px",
              padding: "24px 28px",
              border: "1px solid rgba(255,255,255,0.1)",
            }}>
              <h4 style={{ color: "#FBBF24", marginBottom: "10px", fontSize: "16px" }}>
                {faq.q}
              </h4>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "15px", lineHeight: "1.7", margin: 0 }}>
                {faq.r}
              </p>
            </div>
          ))}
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

export default ContactPage;

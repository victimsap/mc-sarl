import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import {
  FaPalette, FaUsb, FaPrint, FaFire,
  FaStar, FaArrowRight, FaCheckCircle
} from "react-icons/fa";
import clientA from "../assets/images/a.jpeg";
import clientB from "../assets/images/b.jpeg";
import clientC from "../assets/images/c.jpeg";
import clientD from "../assets/images/d.jpeg";
import clientE from "../assets/images/e.jpeg";
import clientF from "../assets/images/f.jpeg";
import emailjs from "@emailjs/browser";
emailjs.init("zadox63PODLcn1-e6");

function AcceuilPage() {
  const [formData, setFormData] = useState({ nom: "", email: "", message: "" });
  const [newsletter, setNewsletter] = useState({
    nom: "", email: "", telephone: "", sujet: "", probleme: ""
  });

  const handleNewsletter = (e) => {
    e.preventDefault();
    emailjs.send(
      "service_nhtypgz",
      "template_7lode7h",
      {
        nom: newsletter.nom,
        email: newsletter.email,
        telephone: newsletter.telephone,
        sujet: newsletter.sujet,
        message: newsletter.probleme,
      },
      "zadox63PODLcn1-e6"
    )
      .then(() => {
        alert("✅ Votre demande a bien été enregistrée ! Nous vous répondrons bientôt.");
        setNewsletter({ nom: "", email: "", telephone: "", sujet: "", probleme: "" });
      })
      .catch((error) => {
        console.log("ERREUR EMAILJS:", error);
        alert("❌ Erreur : " + JSON.stringify(error));
      });
  };

  const handleForm = (e) => {
    e.preventDefault();
    emailjs.send(
      "service_nhtypgz",
      "template_7lode7h",
      {
        nom: formData.nom,
        email: formData.email,
        telephone: "",
        sujet: "Message depuis le formulaire de contact",
        message: formData.message,
      },
      "zadox63PODLcn1-e6"
    )
      .then(() => {
        alert("✅ Message envoyé ! Nous vous répondrons bientôt.");
        setFormData({ nom: "", email: "", message: "" });
      })
      .catch((error) => {
        console.log("ERREUR EMAILJS:", error);
        alert("❌ Erreur : " + JSON.stringify(error));
      });
  };

  const services = [
    {
      icon: <FaPalette size={40} />,
      titre: "Maquette CorelDRAW",
      desc: "Création de designs uniques et personnalisés sur CorelDRAW selon vos envies et besoins.",
    },
    {
      icon: <FaUsb size={40} />,
      titre: "Transfert USB",
      desc: "Transfert sécurisé de vos maquettes sur clé USB pour une gestion optimale de vos fichiers.",
    },
    {
      icon: <FaPrint size={40} />,
      titre: "Impression Papier",
      desc: "Impression haute qualité de vos designs sur papier spécial pour préparer le transfert.",
    },
    {
      icon: <FaFire size={40} />,
      titre: "Transfert à Chaud",
      desc: "Application thermique du design directement sur tissu pour un rendu professionnel et durable.",
    },
  ];

  const realisations = [
    { icon: <FaPalette size={36} />, titre: "Pagnes de mariage", desc: "Tenues personnalisées pour cérémonies" },
    { icon: <FaPrint size={36} />, titre: "Uniformes corporate", desc: "Tenues professionnelles pour entreprises" },
    { icon: <FaFire size={36} />, titre: "Tenues associatives", desc: "Habits de groupe pour associations" },
    { icon: <FaPalette size={36} />, titre: "Collections événements", desc: "Pagnes pour fêtes et célébrations" },
    { icon: <FaPrint size={36} />, titre: "Broderies personnalisées", desc: "Finitions haut de gamme sur mesure" },
    { icon: <FaFire size={36} />, titre: "Impressions artistiques", desc: "Motifs culturels et traditionnels" },
  ];

  const temoignages = [
    {
      nom: "Marie K.",
      poste: "Cliente particulière",
      avis: "MC SARL a réalisé les pagnes de notre mariage. Un travail impeccable, les couleurs étaient exactement comme sur la maquette !",
      note: 5,
    },
    {
      nom: "Jean-Paul M.",
      poste: "Directeur d'entreprise",
      avis: "Service rapide et professionnel. Je recommande vivement pour tout événement corporate ou familial.",
      note: 5,
    },
    {
      nom: "Association Femmes Unies",
      poste: "Organisation communautaire",
      avis: "Notre tenue de groupe est magnifique ! MC SARL a su capturer l'essence de notre association dans le design.",
      note: 5,
    },
  ];

  const clients = [
    { nom: "Mairie de Douala", secteur: "Administration publique", img: clientA, merci: "Merci pour votre confiance et fidélité !" },
    { nom: "Groupe Scolaire Lumière", secteur: "Éducation", img: clientB, merci: "Un honneur de vous habiller avec style." },
    { nom: "Association des Femmes Unies", secteur: "Société civile", img: clientC, merci: "Ensemble, nous créons la beauté." },
    { nom: "Hôtel Akwa Palace", secteur: "Hôtellerie", img: clientD, merci: "Votre élégance est notre fierté." },
    { nom: "Cameroon Airlines", secteur: "Transport", img: clientE, merci: "Merci de nous faire confiance." },
    { nom: "MTN Cameroun", secteur: "Télécommunications", img: clientF, merci: "Partenaire de votre image depuis 5 ans." },
  ];

  return (
    <div className="acceuil">
      <Navbar />
      <Hero />

      {/* ===== À PROPOS (résumé) ===== */}
      <section id="apropos" className="apropos">
        <div className="apropos-content">
          <div className="apropos-text">
            <span className="section-tag">Qui sommes-nous</span>
            <h2 style={{ textAlign: "left" }}>MC SARL,<br />l'art du pagne personnalisé</h2>
            <p>
              MC SARL est une structure camerounaise spécialisée dans la confection
              de pagnes personnalisés. Nous combinons créativité numérique et techniques
              d'impression thermique pour offrir des pagnes uniques, porteurs d'identité et de style.
            </p>
            <p>
              De la conception de votre maquette jusqu'au transfert à chaud sur tissu,
              notre équipe passionnée vous accompagne à chaque étape.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "24px" }}>
              <Link to="/apropos" className="btn btn-primary">
                Savoir plus <FaArrowRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="btn btn-primary"
                onMouseEnter={(e) => e.currentTarget.style.background = "#2B3A6B"}
                onMouseLeave={(e) => e.currentTarget.style.background = "#1B254B"}
              >
                Nous contacter
              </Link>
            </div>
          </div>
          <div className="apropos-stats">
            {[
              { nb: "500+", label: "Clients satisfaits" },
              { nb: "1000+", label: "Pagnes confectionnés" },
              { nb: "5+", label: "Années d'expérience" },
              { nb: "100%", label: "Fait main & qualité" },
            ].map((s, i) => (
              <div className="stat-card" key={i}>
                <span className="stat-nb">{s.nb}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="services">
        <div className="section-header">
          <span className="section-tag">Ce que nous faisons</span>
          <h2>Nos Services</h2>
          <p className="section-subtitle">
            De la conception numérique à l'impression sur tissu, nous maîtrisons chaque étape.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.titre}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <Link to="/services" className="btn btn-primary">
            Voir tous nos services <FaArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ===== RÉALISATIONS ===== */}
      <section id="realisations" className="realisations">
        <div className="section-header">
          <span className="section-tag">Notre travail</span>
          <h2>Nos Réalisations</h2>
          <p className="section-subtitle">Découvrez quelques-unes de nos créations les plus marquantes.</p>
        </div>
        <div className="portfolio-grid">
          {realisations.map((r, i) => (
            <div className="portfolio-item" key={i}>
              <div className="portfolio-placeholder">
                <span>{r.icon}</span>
                <p>{r.titre}</p>
                <small>{r.desc}</small>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <Link to="/realisations" className="btn btn-primary">
            Voir tous les projets <FaArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ===== TÉMOIGNAGES ===== */}
      <section className="temoignages">
        <div className="section-header">
          <span className="section-tag">Ils nous font confiance</span>
          <h2>Témoignages</h2>
          <p className="section-subtitle">Ce que nos clients disent de nous.</p>
        </div>
        <div className="temoignages-grid">
          {temoignages.map((t, i) => (
            <div className="temoignage-card" key={i}>
              <div className="temoignage-stars">
                {[...Array(t.note)].map((_, j) => (
                  <FaStar key={j} color="#FBBF24" size={16} />
                ))}
              </div>
              <p className="temoignage-avis">"{t.avis}"</p>
              <div className="temoignage-footer">
                <div className="temoignage-avatar">
                  {t.nom.charAt(0)}
                </div>
                <div>
                  <span className="temoignage-nom">{t.nom}</span>
                  <span className="temoignage-poste">{t.poste}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== NOS CLIENTS ===== */}
      <section className="nos-clients">
        <div className="section-header">
          <span className="section-tag">Ils nous ont fait confiance</span>
          <h2>Nos Clients</h2>
          <p className="section-subtitle">Des structures de renom qui nous font confiance.</p>
        </div>

        {/* DÉFILÉ CONTINU */}
        <div style={{ overflow: "hidden", width: "100%", position: "relative" }}>
          <div
            className="clients-scroll"
            style={{
              display: "flex",
              gap: "24px",
              animation: "scrollClients 20s linear infinite",
              width: "max-content",
            }}
          >
            {[...clients, ...clients, ...clients].map((c, i) => (
              <div
                key={i}
                style={{
                  width: "220px",
                  height: "150px",
                  borderRadius: "12px",
                  overflow: "hidden",
                  flexShrink: 0,
                  position: "relative",
                  boxShadow: "0 4px 20px rgba(27,37,75,0.15)",
                }}
              >
                {/* IMAGE */}
                <div style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url(${c.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }} />

                {/* BANDE BAS — dégradé strident très transparent + texte discret */}
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "38%",
                  background: "linear-gradient(to top, rgba(27,37,75,0.45) 0%, rgba(27,37,75,0.15) 60%, transparent 100%)",
                  backdropFilter: "blur(1.5px)",
                  WebkitBackdropFilter: "blur(1.5px)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  padding: "0 10px 10px",
                  clipPath: "polygon(0 45%, 100% 0%, 100% 100%, 0% 100%)",
                }}>
                  <p style={{
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "10px",
                    fontWeight: "500",
                    textAlign: "center",
                    lineHeight: "1.4",
                    margin: 0,
                    letterSpacing: "0.3px",
                    textShadow: "0 1px 4px rgba(0,0,0,0.3)",
                  }}>
                    {c.merci}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FORMULAIRE DEMANDE ===== */}
      <section className="demande">
        <div className="section-header">
          <span className="section-tag">Parlez-nous de vous</span>
          <h2>Exposez votre besoin</h2>
          <p className="section-subtitle">Laissez votre nom, email et décrivez votre projet.</p>
        </div>
        <form className="demande-form" onSubmit={handleNewsletter}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Votre nom complet"
              value={newsletter.nom}
              onChange={(e) => setNewsletter({ ...newsletter, nom: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Votre adresse email"
              value={newsletter.email}
              onChange={(e) => setNewsletter({ ...newsletter, email: e.target.value })}
              required
            />
          </div>
          <input
            type="tel"
            placeholder="+237 600 000 000"
            value={newsletter.telephone}
            onChange={(e) => setNewsletter({ ...newsletter, telephone: e.target.value })}
          />
          <select
            value={newsletter.sujet}
            onChange={(e) => setNewsletter({ ...newsletter, sujet: e.target.value })}
            required
          >
            <option value="">Choisissez un sujet</option>
            <option value="Demande de devis">Demande de devis</option>
            <option value="Commande de pagnes">Commande de pagnes</option>
            <option value="Renseignements">Renseignements sur les services</option>
            <option value="Suivi de commande">Suivi de commande</option>
            <option value="Partenariat">Partenariat</option>
            <option value="Autre">Autre</option>
          </select>
          <textarea
            placeholder="Décrivez votre projet ou problème..."
            rows={5}
            value={newsletter.probleme}
            onChange={(e) => setNewsletter({ ...newsletter, probleme: e.target.value })}
            required
          />
          <button type="submit" className="btn btn-primary">
            Envoyer ma demande <FaArrowRight size={14} />
          </button>
        </form>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="contact">
        <div className="section-header">
          <span className="section-tag">Écrivez-nous</span>
          <h2>Formulaire de Contact</h2>
        </div>
        <form className="contact-form" onSubmit={handleForm}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Votre nom"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Votre email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <textarea
            placeholder="Votre message..."
            rows={6}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
          />
          <button type="submit" className="btn btn-primary">Envoyer le message</button>
        </form>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-sarl">MC</span><span className="brand-sarl"> SARL</span>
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
            <p>📞 +237 673 501 902</p>
            <p>✉️ contact@mcsarl.cm</p>
          </div>
          <div className="footer-social">
            <h4>Suivez-nous</h4>
            <div className="social-icons">
              <a href="#" aria-label="Facebook" className="social-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="social-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="#" aria-label="X" className="social-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MC SARL — Tous droits réservés.</p>
        </div>
      </footer>

      {/* WHATSAPP FIXE */}
      <a href="https://wa.me/237673501902" target="_blank" rel="noreferrer" className="whatsapp-fixed" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}

export default AcceuilPage;

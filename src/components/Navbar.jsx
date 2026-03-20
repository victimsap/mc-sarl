import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const location = useLocation();

    const liens = [
        { label: "Accueil", path: "/" },
        { label: "À Propos", path: "/apropos" },
        { label: "Services", path: "/services" },
        { label: "Réalisations", path: "/realisations" },
        { label: "Contact", path: "/contact" },
    ];

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <span className="brand-mc">MC</span>
                <span className="brand-sarl"> SARL</span>
            </Link>
            <ul className="nav-links">
                {liens.map((lien, i) => (
                    <li key={i}>
                        <Link
                            to={lien.path}
                            className={`nav-link ${location.pathname === lien.path ? "active" : ""}`}
                        >
                            {lien.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navbar;
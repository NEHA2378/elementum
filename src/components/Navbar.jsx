import { useState } from 'react';
import './Navbar.css';

const links = ['Home', 'Studio', 'Services', 'Contact', 'FAQs'];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar__logo">Elementum</div>

            <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
                {links.map(l => (
                    <li key={l}>
                        <a href="#" className="navbar__link">{l}</a>
                    </li>
                ))}
            </ul>

            <button
                className="navbar__hamburger"
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Toggle menu"
            >
                <span /><span /><span />
            </button>
        </nav>
    );
}
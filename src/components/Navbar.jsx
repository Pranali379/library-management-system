
import { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        <BookOpen size={28} aria-hidden="true" />
        <span>BookNest</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? (
  <X size={25} aria-hidden="true" />
) : (
  <Menu size={25} aria-hidden="true" />
)}
      </button>

      <nav
        id="main-navigation"
        className={`nav-links ${menuOpen ? "active" : ""}`}
        aria-label="Main navigation"
      >
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#books" onClick={closeMenu}>Explore Books</a>
        <a href="#categories" onClick={closeMenu}>Categories</a>
        <a href="#about" onClick={closeMenu}>About Us</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>

      <a href="#books" className="nav-button">
        Browse Library
      </a>
    </header>
  );
}

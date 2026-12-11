
import { ArrowRight, BookOpen } from "lucide-react";
import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <span className="hero-tag">
          <BookOpen size={16} aria-hidden="true" />
          YOUR DIGITAL LIBRARY
        </span>

        <h1>
          Discover Your Next
          <span> Great Read.</span>
        </h1>

        <p>
          Explore a world of knowledge, imagination and inspiration.
          Find your favourite books and make every reading moment count
          with BookNest.
        </p>

        <div className="hero-actions">
          <a href="#books" className="primary-button">
            Explore Books
            <ArrowRight size={18} aria-hidden="true" />
          </a>

          <a href="#about" className="secondary-button">
            Learn More
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <p className="hero-stat-number">500+</p>
            <p>Books Available</p>
          </div>

          <div>
            <p className="hero-stat-number">20+</p>
            <p>Categories</p>
          </div>

          <div>
            <p className="hero-stat-number">100%</p>
            <p>Free to Explore</p>
          </div>
        </div>
      </div>

      <div className="hero-image-container">
        <img
          src={heroImage}
          alt="A welcoming illustration representing a collection of books"
          className="hero-image"
        />
      </div>
    </section>
  );
}

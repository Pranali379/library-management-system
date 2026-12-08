
import { ArrowRight, BookOpen, Search } from "lucide-react";
import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <span className="hero-tag">
          <BookOpen size={16} />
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
            <ArrowRight size={18} />
          </a>

          <a href="#about" className="secondary-button">
            Learn More
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h3>500+</h3>
            <p>Books Available</p>
          </div>

          <div>
            <h3>20+</h3>
            <p>Categories</p>
          </div>

          <div>
            <h3>100%</h3>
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

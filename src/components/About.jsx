
import { BookOpen, Users, Lightbulb, Heart } from "lucide-react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900"
          alt="A peaceful library filled with bookshelves"
          loading="lazy"
        />

        <div className="about-image-badge">
          <BookOpen size={25} />
          <span>Knowledge for Everyone</span>
        </div>
      </div>

      <div className="about-content">
        <span className="section-tag">ABOUT BOOKNEST</span>

        <h2>
          A World of Books,
          <span> A Lifetime of Learning.</span>
        </h2>

        <p>
          BookNest is a digital library platform designed to
          make discovering books simple, enjoyable and accessible.
          Whether you love fiction, technology, finance or personal
          growth, there is always something new waiting for you.
        </p>

        <p>
          Our goal is to encourage reading, support continuous
          learning and bring knowledge closer to everyone.
        </p>

        <div className="about-features">
          <div>
            <Users size={22} />
            <span>For Every Reader</span>
          </div>

          <div>
            <Lightbulb size={22} />
            <span>Learn Something New</span>
          </div>

          <div>
            <Heart size={22} />
            <span>Built for Book Lovers</span>
          </div>
        </div>

        <a href="#books" className="about-button">
          Discover Our Collection →
        </a>
      </div>
    </section>
  );
}

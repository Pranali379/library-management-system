
import {
  BookOpen,
  Mail,
  MapPin,
  Phone,
  Code,
  Globe,
  Users,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <BookOpen size={28} />
            <span>BookNest</span>
          </a>

          <p>
            Discover stories, explore knowledge and make
            reading a part of your everyday life.
          </p>

          <div className="social-links">
            <a href="https://www.instagram.com/"
               target="_blank"
               rel="noreferrer"
               aria-label="Instagram">
             <Globe size={19} />
            </a>

            <a href="https://www.linkedin.com/"
               target="_blank"
               rel="noreferrer"
               aria-label="LinkedIn">
              <Users size={19} />
            </a>

            <a href="https://github.com/"
               target="_blank"
               rel="noreferrer"
               aria-label="GitHub">
              <Code size={19} />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#books">Explore Books</a>
          <a href="#categories">Categories</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Our Categories</h3>
          <a href="#books">Fiction</a>
          <a href="#books">Technology</a>
          <a href="#books">Finance</a>
          <a href="#books">Self Development</a>
        </div>

        <div className="footer-contact">
          <h3>Get in Touch</h3>

          <p>
            <Mail size={17} />
            hello@booknest.example
          </p>

          <p>
            <Phone size={17} />
            Contact details coming soon
          </p>

          <p>
            <MapPin size={17} />
            Online Digital Library
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} BookNest.
          All rights reserved.
        </p>

        <p>Made with ♥ for book lovers.</p>
      </div>
    </footer>
  );
}


import {
  BookOpen,
  Code,
  Wallet,
  Brain,
  Target,
  Heart
} from "lucide-react";

const categories = [
  { name: "Fiction", icon: BookOpen, description: "Stories and imagination" },
  { name: "Technology", icon: Code, description: "Explore innovation" },
  { name: "Finance", icon: Wallet, description: "Learn about money" },
  { name: "Self Development", icon: Brain, description: "Grow every day" },
  { name: "Productivity", icon: Target, description: "Make every moment count" },
  { name: "Lifestyle", icon: Heart, description: "Discover better living" },
];

export default function Categories({ onSelectCategory }) {
  return (
    <section className="categories-section" id="categories">
      <div className="section-heading">
        <span className="section-tag">BROWSE BY INTEREST</span>
        <h2>Explore Categories</h2>
        <p>Find books that match your interests and curiosity.</p>
      </div>

      <div className="categories-grid">
        {categories.map(({ name, icon: Icon, description }) => (
          <button
            type="button"
            className="category-card"
            key={name}
            onClick={() => onSelectCategory(name)}
          >
            <Icon size={30} />
            <h3>{name}</h3>
            <p>{description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

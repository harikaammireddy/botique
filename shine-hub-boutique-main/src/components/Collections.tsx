import { Link } from "react-router-dom";

const categories = [
  { id: 1, name: "Earrings", icon: "💎" },
  { id: 2, name: "Chain Pendant", icon: "📿" },
  { id: 3, name: "Handbags", icon: "👜" },
  { id: 4, name: "Bangles", icon: "⭕" },
  { id: 5, name: "Finger Rings", icon: "💍" },
  { id: 6, name: "Mangalsutra", icon: "✨" },
  { id: 7, name: "Necklaces", icon: "👑" },
  { id: 8, name: "Bracelets", icon: "⚡" },
];

const Collections = () => {
  return (
    <section className="py-16 bg-gradient-elegant">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
            Discover Our Collections
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our curated selection of fine jewelry
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/collections"
              className="group flex flex-col items-center space-y-4 transition-smooth"
            >
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-card shadow-soft group-hover:shadow-gold transition-smooth">
                <div className="absolute inset-0 rounded-full gradient-gold opacity-0 group-hover:opacity-10 transition-smooth" />
                <span className="text-5xl">{category.icon}</span>
              </div>
              <h3 className="text-center font-medium text-foreground group-hover:text-primary transition-smooth">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;

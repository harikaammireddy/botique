import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const collections = [
  {
    id: 1,
    name: "Bridal Collection",
    description: "Exquisite pieces for your special day",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    itemCount: 120,
  },
  {
    id: 2,
    name: "Diamond Elegance",
    description: "Timeless diamond jewelry",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    itemCount: 85,
  },
  {
    id: 3,
    name: "Gold Classics",
    description: "Traditional gold masterpieces",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
    itemCount: 150,
  },
  {
    id: 4,
    name: "Contemporary Designs",
    description: "Modern and trendy jewelry",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    itemCount: 95,
  },
];

const CollectionsPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] bg-gradient-elegant flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl space-y-4 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground">
                Our Collections
              </h1>
              <p className="text-xl text-muted-foreground">
                Discover curated collections for every occasion and style
              </p>
            </div>
          </div>
        </section>

        {/* Collections Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {collections.map((collection) => (
                <Link
                  key={collection.id}
                  to="/products"
                  className="group relative overflow-hidden rounded-lg shadow-medium hover:shadow-gold transition-smooth"
                >
                  <div className="relative h-[400px] overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 to-secondary/20" />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-secondary-foreground">
                    <h2 className="text-3xl font-serif font-bold mb-2">
                      {collection.name}
                    </h2>
                    <p className="text-secondary-foreground/90 mb-4">
                      {collection.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{collection.itemCount} items</span>
                      <Button 
                        variant="ghost" 
                        className="text-secondary-foreground hover:text-primary group-hover:translate-x-2 transition-smooth"
                      >
                        Explore <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CollectionsPage;

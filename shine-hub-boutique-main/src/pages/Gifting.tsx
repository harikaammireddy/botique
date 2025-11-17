import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Gift, Star } from "lucide-react";

const giftProducts = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  name: `Perfect Gift ${["Pendant", "Bracelet", "Earrings"][i % 3]}`,
  price: Math.floor(Math.random() * 30000) + 5000,
  originalPrice: Math.floor(Math.random() * 50000) + 8000,
  rating: Math.floor(Math.random() * 2) + 4,
  reviews: Math.floor(Math.random() * 200) + 50,
  image: `https://images.unsplash.com/photo-${
    [
      "1515562141207-7a88fb7ce338",
      "1611591437281-460bfbe1220a",
      "1599643477877-530eb83abc8e",
    ][i % 3]
  }?auto=format&fit=crop&w=600&q=80`,
}));

const occasions = [
  { name: "Birthday", icon: "🎂", color: "from-pink-500 to-rose-500" },
  { name: "Anniversary", icon: "💝", color: "from-red-500 to-pink-500" },
  { name: "Graduation", icon: "🎓", color: "from-blue-500 to-indigo-500" },
  { name: "Festive", icon: "✨", color: "from-amber-500 to-orange-500" },
];

const Gifting = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[500px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1920&q=80"
            alt="Gifting Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/40" />
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl space-y-6 animate-fade-in">
                <div className="flex items-center space-x-2 text-primary">
                  <Gift className="h-6 w-6" />
                  <span className="font-semibold">Gift Collection</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary-foreground">
                  The Perfect Gift Awaits
                </h1>
                <p className="text-xl text-secondary-foreground/90">
                  Celebrate life's special moments with exquisite jewelry gifts
                </p>
                <div className="flex gap-4">
                  <Button size="lg" className="gradient-gold shadow-gold text-primary-foreground">
                    Shop Gifts
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="bg-card/50 backdrop-blur-sm border-secondary-foreground/20 text-secondary-foreground hover:bg-card"
                  >
                    Gift Guide
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Occasion */}
        <section className="py-16 bg-gradient-elegant">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
                Shop by Occasion
              </h2>
              <p className="text-lg text-muted-foreground">
                Find the perfect gift for every celebration
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {occasions.map((occasion) => (
                <div
                  key={occasion.name}
                  className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-medium transition-smooth cursor-pointer"
                >
                  <div className={`h-48 bg-gradient-to-br ${occasion.color} flex items-center justify-center`}>
                    <span className="text-6xl">{occasion.icon}</span>
                  </div>
                  <div className="bg-card p-4 text-center">
                    <h3 className="font-semibold text-foreground">{occasion.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Gifts */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
                Trending Gift Ideas
              </h2>
              <p className="text-lg text-muted-foreground">
                Most loved gifts this season
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {giftProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* Gift Services */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
                  Premium Gift Services
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center space-y-3">
                  <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Star className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground">Elegant Packaging</h3>
                  <p className="text-sm text-muted-foreground">
                    Luxury gift boxes and wrapping included
                  </p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Gift className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground">Personalized Messages</h3>
                  <p className="text-sm text-muted-foreground">
                    Add your heartfelt message with every gift
                  </p>
                </div>
                
                <div className="text-center space-y-3">
                  <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <span className="text-xl">🚚</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground">Express Delivery</h3>
                  <p className="text-sm text-muted-foreground">
                    Fast and secure shipping to your loved ones
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Gifting;

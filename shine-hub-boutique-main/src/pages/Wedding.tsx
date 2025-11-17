import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles } from "lucide-react";

const weddingProducts = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: `Bridal ${["Necklace", "Earrings", "Bangles", "Ring"][i % 4]} Set`,
  price: Math.floor(Math.random() * 80000) + 30000,
  originalPrice: Math.floor(Math.random() * 120000) + 50000,
  rating: 5,
  reviews: Math.floor(Math.random() * 300) + 100,
  image: `https://images.unsplash.com/photo-${
    [
      "1515562141207-7a88fb7ce338",
      "1611591437281-460bfbe1220a",
      "1599643477877-530eb83abc8e",
      "1605100804763-247f67b3557e",
    ][i % 4]
  }?auto=format&fit=crop&w=600&q=80`,
}));

const Wedding = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[500px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80"
            alt="Wedding Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/40" />
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl space-y-6 animate-fade-in">
                <div className="flex items-center space-x-2 text-primary">
                  <Sparkles className="h-6 w-6" />
                  <span className="font-semibold">Wedding Collection</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary-foreground">
                  Make Your Special Day Unforgettable
                </h1>
                <p className="text-xl text-secondary-foreground/90">
                  Discover our exclusive bridal jewelry collection, crafted to make you shine on your big day
                </p>
                <Button size="lg" className="gradient-gold shadow-gold text-primary-foreground">
                  <Heart className="mr-2 h-5 w-5" />
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-16 bg-gradient-elegant">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
                Bridal Essentials
              </h2>
              <p className="text-lg text-muted-foreground">
                Complete your wedding look with our curated selection
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {weddingProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-gold">
                    <span className="text-3xl">💎</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Premium Quality</h3>
                <p className="text-muted-foreground">
                  Only the finest materials and craftsmanship for your special day
                </p>
              </div>
              
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-gold">
                    <span className="text-3xl">✨</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Custom Design</h3>
                <p className="text-muted-foreground">
                  Personalize your jewelry to match your unique style
                </p>
              </div>
              
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-gold">
                    <span className="text-3xl">🎁</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Expert Consultation</h3>
                <p className="text-muted-foreground">
                  Our specialists help you find the perfect pieces
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Wedding;

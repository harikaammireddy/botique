import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlidersHorizontal } from "lucide-react";

// Mock product data
const products = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Elegant ${["Gold", "Diamond", "Pearl", "Ruby"][i % 4]} Necklace Set`,
  price: Math.floor(Math.random() * 50000) + 10000,
  originalPrice: Math.floor(Math.random() * 80000) + 20000,
  rating: Math.floor(Math.random() * 2) + 4,
  reviews: Math.floor(Math.random() * 500) + 50,
  image: `https://images.unsplash.com/photo-${
    [
      "1515562141207-7a88fb7ce338",
      "1611591437281-460bfbe1220a",
      "1599643477877-530eb83abc8e",
      "1605100804763-247f67b3557e",
    ][i % 4]
  }?auto=format&fit=crop&w=600&q=80`,
}));

const Products = () => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
            Necklace Sets
          </h1>
          <p className="text-muted-foreground">
            Showing {products.length} products
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
          </Button>

          <div className="ml-auto flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden md:inline">
              Sort by:
            </span>
            <Select defaultValue="latest">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                <SelectItem value="latest">Latest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="popular">Popularity</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } md:block md:col-span-1`}
          >
            <div className="sticky top-24 bg-card p-6 rounded-lg border shadow-soft">
              <ProductFilters />
            </div>
          </aside>

          {/* Products Grid */}
          <div className="md:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;

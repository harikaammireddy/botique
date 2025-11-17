import { Search, ShoppingBag, User, Heart, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import CartDrawer from "./CartDrawer";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { totalItems } = useCart();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections" },
    { name: "Wedding", href: "/wedding" },
    { name: "Gifting", href: "/gifting" },
    { name: "Rings", href: "/products?category=rings" },
    { name: "Earrings", href: "/products?category=earrings" },
    { name: "Necklaces", href: "/products?category=necklaces" },
    { name: "Bracelets", href: "/products?category=bracelets" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-soft">
        <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-gold">
              <span className="text-xl font-bold text-primary-foreground">L</span>
            </div>
            <span className="text-2xl font-serif font-bold text-foreground">Luxe Jewelry</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden flex-1 max-w-md mx-8 md:flex">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for jewelry..."
                className="w-full pl-10 bg-muted/50 border-border focus-visible:ring-primary"
              />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground font-semibold">
                  {totalItems}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center justify-center space-x-8 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-3 border-t">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block text-sm font-medium text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 border-t">
              <Input
                type="search"
                placeholder="Search for jewelry..."
                className="w-full bg-muted/50"
              />
            </div>
          </nav>
        )}
      </div>
    </header>

    <CartDrawer open={isCartOpen} onOpenChange={setIsCartOpen} />
  </>
  );
};

export default Header;

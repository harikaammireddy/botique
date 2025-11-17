import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-semibold">Luxe Jewelry</h3>
            <p className="text-sm text-secondary-foreground/80">
              Exquisite handcrafted jewelry for every occasion. Quality and elegance in every piece.
            </p>
          </div>

          {/* Associate With Us */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Associate With Us</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Partnership
                </Link>
              </li>
            </ul>
          </div>

          {/* Policy Matters */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Policy Matters</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-primary transition-smooth">
                  Return & Exchange
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Stay Updated</h4>
            <p className="text-sm text-secondary-foreground/80">
              Subscribe to our newsletter for exclusive offers
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50"
              />
              <Button className="gradient-gold text-primary-foreground">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-secondary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary-foreground/80">
            © 2024 Luxe Jewelry. All rights reserved.
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-secondary-foreground hover:text-primary">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-secondary-foreground hover:text-primary">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-secondary-foreground hover:text-primary">
              <Twitter className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-secondary-foreground hover:text-primary">
              <Youtube className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

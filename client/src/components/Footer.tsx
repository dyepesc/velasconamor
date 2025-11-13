import { Link } from "wouter";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="bg-muted mt-20 border-t">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/candles" data-testid="link-footer-candles">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer">Candles</span>
                </Link>
              </li>
              <li>
                <Link href="/bedroom" data-testid="link-footer-beds">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer">Beds</span>
                </Link>
              </li>
              <li>
                <Link href="/bedroom" data-testid="link-footer-nightstands">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer">Nightstands</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer">Shipping Info</li>
              <li className="hover:text-foreground cursor-pointer">Returns</li>
              <li className="hover:text-foreground cursor-pointer">Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">About</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer">Our Story</li>
              <li className="hover:text-foreground cursor-pointer">Sustainability</li>
              <li className="hover:text-foreground cursor-pointer">Careers</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get updates on new arrivals and special offers
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-newsletter"
              />
              <Button type="submit" className="w-full" data-testid="button-subscribe">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-4">
            <Button size="icon" variant="ghost" data-testid="button-social-facebook">
              <Facebook className="w-5 h-5" />
            </Button>
            <Button size="icon" variant="ghost" data-testid="button-social-instagram">
              <Instagram className="w-5 h-5" />
            </Button>
            <Button size="icon" variant="ghost" data-testid="button-social-twitter">
              <Twitter className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 CozyHome. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

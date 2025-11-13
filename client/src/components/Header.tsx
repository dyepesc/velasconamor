import { ShoppingCart, Search, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";

interface HeaderProps {
  cartItemCount?: number;
  onSearchChange?: (value: string) => void;
}

export default function Header({ cartItemCount = 0, onSearchChange }: HeaderProps) {
  const [location] = useLocation();
  const [isDark, setIsDark] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const dark = document.documentElement.classList.contains("dark");
    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleSearch = (value: string) => {
    setSearchValue(value);
    onSearchChange?.(value);
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <Link href="/" data-testid="link-home">
            <h1 className="text-2xl font-bold text-primary cursor-pointer">CozyHome</h1>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" data-testid="link-home-nav">
              <span className={`cursor-pointer hover-elevate px-3 py-2 rounded-md ${location === "/" ? "text-primary font-semibold" : "text-foreground"}`}>
                Home
              </span>
            </Link>
            <Link href="/candles" data-testid="link-candles">
              <span className={`cursor-pointer hover-elevate px-3 py-2 rounded-md ${location === "/candles" ? "text-primary font-semibold" : "text-foreground"}`}>
                Candles
              </span>
            </Link>
            <Link href="/bedroom" data-testid="link-bedroom">
              <span className={`cursor-pointer hover-elevate px-3 py-2 rounded-md ${location === "/bedroom" ? "text-primary font-semibold" : "text-foreground"}`}>
                Beds & Nightstands
              </span>
            </Link>
          </nav>

          <div className="flex items-center gap-2 flex-1 md:flex-initial max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-10"
                value={searchValue}
                onChange={(e) => handleSearch(e.target.value)}
                data-testid="input-search"
              />
            </div>
            <Button size="icon" variant="ghost" onClick={toggleTheme} data-testid="button-theme-toggle">
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button size="icon" variant="ghost" className="relative" data-testid="button-cart">
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 min-w-5 flex items-center justify-center p-1 text-xs" data-testid="badge-cart-count">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

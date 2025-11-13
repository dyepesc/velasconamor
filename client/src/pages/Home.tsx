import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

// todo: remove mock functionality
import christmasCandle from "@assets/generated_images/Christmas_candle_product_76642b49.png";
import springCandle from "@assets/generated_images/Spring_candle_product_29f61580.png";
import summerCandle from "@assets/generated_images/Summer_candle_product_09c4fc9a.png";
import fallCandle from "@assets/generated_images/Fall_candle_product_fbcd8aab.png";
import singleBed from "@assets/generated_images/Single_bed_product_0fd29984.png";
import doubleBed from "@assets/generated_images/Double_bed_product_b5dfa6e5.png";
import childrenBed from "@assets/generated_images/Children_bed_product_c07ac00e.png";
import woodenNightstand from "@assets/generated_images/Wooden_nightstand_product_f4b607a6.png";

// todo: remove mock functionality
const mockProducts = [
  {
    id: "1",
    name: "Christmas Spice Candle",
    description: "Warm cinnamon and pine scent",
    price: 24.99,
    category: "candle",
    imageUrl: christmasCandle,
    season: "christmas",
    rating: 5
  },
  {
    id: "2",
    name: "Spring Blossom Candle",
    description: "Fresh lavender and cherry blossom",
    price: 22.99,
    category: "candle",
    imageUrl: springCandle,
    season: "spring",
    rating: 5
  },
  {
    id: "3",
    name: "Summer Breeze Candle",
    description: "Ocean and citrus notes",
    price: 23.99,
    category: "candle",
    imageUrl: summerCandle,
    season: "summer",
    rating: 5
  },
  {
    id: "4",
    name: "Autumn Harvest Candle",
    description: "Pumpkin spice and maple",
    price: 24.99,
    category: "candle",
    imageUrl: fallCandle,
    season: "fall",
    rating: 5
  },
  {
    id: "5",
    name: "Modern Single Bed",
    description: "Minimalist Scandinavian design",
    price: 399.99,
    category: "bed",
    imageUrl: singleBed,
    bedSize: "single",
    rating: 5
  },
  {
    id: "6",
    name: "Luxury Double Bed",
    description: "Upholstered grey headboard",
    price: 799.99,
    category: "bed",
    imageUrl: doubleBed,
    bedSize: "double",
    rating: 5
  },
  {
    id: "7",
    name: "Kids Rainbow Bed",
    description: "Colorful and safe for children",
    price: 349.99,
    category: "bed",
    imageUrl: childrenBed,
    bedSize: "children",
    rating: 5
  },
  {
    id: "8",
    name: "Oak Wood Nightstand",
    description: "Natural finish, two drawers",
    price: 179.99,
    category: "nightstand",
    imageUrl: woodenNightstand,
    rating: 5
  }
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [, setLocation] = useLocation();

  const handleAddToCart = (id: string) => {
    setCartCount(prev => prev + 1);
    console.log("Added to cart:", id);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartCount} />
      <main className="flex-1">
        <Hero />
        
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground text-lg">
              Discover our most popular items
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {mockProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                imageUrl={product.imageUrl}
                category={product.category}
                season={product.season}
                bedSize={product.bedSize}
                rating={product.rating}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setLocation("/candles")}
              data-testid="button-view-all"
            >
              View All Products
            </Button>
          </div>
        </section>

        <section className="bg-muted py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">Why Choose CozyHome?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="font-semibold text-xl mb-2">Free Shipping</h3>
                <p className="text-muted-foreground">On orders over $50</p>
              </div>
              <div>
                <div className="text-4xl mb-4">✓</div>
                <h3 className="font-semibold text-xl mb-2">Quality Guarantee</h3>
                <p className="text-muted-foreground">30-day money back</p>
              </div>
              <div>
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="font-semibold text-xl mb-2">Secure Checkout</h3>
                <p className="text-muted-foreground">Safe & encrypted</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

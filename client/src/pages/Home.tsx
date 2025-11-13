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
    id: "9",
    name: "Winter Wonderland",
    description: "Frosted pine and vanilla",
    price: 26.99,
    category: "candle",
    imageUrl: christmasCandle,
    season: "christmas",
    rating: 5
  },
  {
    id: "10",
    name: "Garden Fresh",
    description: "Rose and jasmine blend",
    price: 21.99,
    category: "candle",
    imageUrl: springCandle,
    season: "spring",
    rating: 5
  },
  {
    id: "11",
    name: "Tropical Paradise",
    description: "Coconut and mango fusion",
    price: 23.99,
    category: "candle",
    imageUrl: summerCandle,
    season: "summer",
    rating: 5
  },
  {
    id: "12",
    name: "Cozy Fireside",
    description: "Smoky wood and amber",
    price: 25.99,
    category: "candle",
    imageUrl: fallCandle,
    season: "fall",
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
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Welcome to Our Candle Collection</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
              Candles are more than just light. They are symbols of warmth, comfort, and connection. 
              Whether celebrating special moments or creating everyday magic, our hand-poured candles 
              carry sentiments that words cannot express. Each flame tells a story of love, hope, and cherished memories.
            </p>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold mb-4">Seasonal Collections</h3>
            <p className="text-muted-foreground">
              Discover scents crafted for every season of your life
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
              View All Candles
            </Button>
          </div>
        </section>

        <section className="bg-muted py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">Why Choose Our Candles?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl mb-4">🕯️</div>
                <h3 className="font-semibold text-xl mb-2">Hand-Poured with Love</h3>
                <p className="text-muted-foreground">Each candle crafted with care</p>
              </div>
              <div>
                <div className="text-4xl mb-4">🌿</div>
                <h3 className="font-semibold text-xl mb-2">Natural Ingredients</h3>
                <p className="text-muted-foreground">Eco-friendly & sustainable</p>
              </div>
              <div>
                <div className="text-4xl mb-4">💝</div>
                <h3 className="font-semibold text-xl mb-2">Perfect Gifts</h3>
                <p className="text-muted-foreground">Share love & sentiments</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

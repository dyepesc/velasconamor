import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";

// todo: remove mock functionality
import christmasCandle from "@assets/generated_images/Christmas_candle_product_76642b49.png";
import springCandle from "@assets/generated_images/Spring_candle_product_29f61580.png";
import summerCandle from "@assets/generated_images/Summer_candle_product_09c4fc9a.png";
import fallCandle from "@assets/generated_images/Fall_candle_product_fbcd8aab.png";

// todo: remove mock functionality
const mockCandles = [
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
  }
];

export default function Candles() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSeasons, setSelectedSeasons] = useState<string[]>([]);
  const [selectedBedSizes, setSelectedBedSizes] = useState<string[]>([]);

  const handleAddToCart = (id: string) => {
    setCartCount(prev => prev + 1);
    console.log("Added to cart:", id);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleSeason = (season: string) => {
    setSelectedSeasons(prev =>
      prev.includes(season) ? prev.filter(s => s !== season) : [...prev, season]
    );
  };

  const toggleBedSize = (size: string) => {
    setSelectedBedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSeasons([]);
    setSelectedBedSizes([]);
  };

  const filteredProducts = useMemo(() => {
    return mockCandles.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeason = selectedSeasons.length === 0 || (product.season && selectedSeasons.includes(product.season));
      return matchesSearch && matchesSeason;
    });
  }, [searchQuery, selectedSeasons]);

  const activeFilters = [...selectedSeasons];

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartCount} onSearchChange={setSearchQuery} />
      <main className="flex-1">
        <div className="bg-primary/10 py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Nuestras Velas</h1>
            <p className="text-lg text-muted-foreground">
              Velas artesanales hechas a mano para cada ocasión
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {activeFilters.length > 0 && (
            <div className="mb-6 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Filtros activos:</span>
              {activeFilters.map(filter => (
                <Badge key={filter} variant="secondary" data-testid={`badge-filter-${filter}`}>
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <FilterSidebar
                selectedCategories={selectedCategories}
                selectedSeasons={selectedSeasons}
                selectedBedSizes={selectedBedSizes}
                onCategoryChange={toggleCategory}
                onSeasonChange={toggleSeason}
                onBedSizeChange={toggleBedSize}
                onClearFilters={clearFilters}
              />
            </aside>

            <div className="flex-1">
              <div className="mb-6">
                <p className="text-muted-foreground">
                  Mostrando {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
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

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg">No se encontraron productos con tus filtros.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";

// todo: remove mock functionality
import singleBed from "@assets/generated_images/Single_bed_product_0fd29984.png";
import doubleBed from "@assets/generated_images/Double_bed_product_b5dfa6e5.png";
import childrenBed from "@assets/generated_images/Children_bed_product_c07ac00e.png";
import woodenNightstand from "@assets/generated_images/Wooden_nightstand_product_f4b607a6.png";
import modernNightstand from "@assets/generated_images/Modern_nightstand_product_2f3db16c.png";

// todo: remove mock functionality
const mockBedroomFurniture = [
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
  },
  {
    id: "11",
    name: "Modern White Nightstand",
    description: "Contemporary metal legs",
    price: 159.99,
    category: "nightstand",
    imageUrl: modernNightstand,
    rating: 5
  },
  {
    id: "12",
    name: "Classic Single Bed",
    description: "Timeless wooden frame",
    price: 449.99,
    category: "bed",
    imageUrl: singleBed,
    bedSize: "single",
    rating: 5
  }
];

export default function Bedroom() {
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
    return mockBedroomFurniture.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesBedSize = selectedBedSizes.length === 0 || (product.bedSize && selectedBedSizes.includes(product.bedSize));
      return matchesSearch && matchesCategory && matchesBedSize;
    });
  }, [searchQuery, selectedCategories, selectedBedSizes]);

  const activeFilters = [...selectedCategories, ...selectedBedSizes];

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartCount} onSearchChange={setSearchQuery} />
      <main className="flex-1">
        <div className="bg-primary/10 py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Bedroom Furniture</h1>
            <p className="text-lg text-muted-foreground">
              Quality beds and nightstands for your perfect bedroom
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {activeFilters.length > 0 && (
            <div className="mb-6 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Active filters:</span>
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
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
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
                    bedSize={product.bedSize}
                    rating={product.rating}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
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

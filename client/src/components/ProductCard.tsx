import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import { useLocation } from "wouter";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  season?: string;
  bedSize?: string;
  rating?: number;
  onAddToCart?: (id: string) => void;
}

export default function ProductCard({ 
  id,
  name, 
  price, 
  imageUrl, 
  category,
  season,
  bedSize,
  rating = 5,
  onAddToCart
}: ProductCardProps) {
  const [, setLocation] = useLocation();

  const getCategoryLabel = () => {
    if (category === "candle" && season) {
      return season.charAt(0).toUpperCase() + season.slice(1);
    }
    if (category === "bed" && bedSize) {
      return bedSize === "children" ? "Kids" : bedSize.charAt(0).toUpperCase() + bedSize.slice(1);
    }
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart?.(id);
  };

  return (
    <Card 
      className="group cursor-pointer hover-elevate overflow-hidden"
      onClick={() => setLocation(`/product/${id}`)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img 
          src={imageUrl} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-product-${id}`}
        />
        <Badge className="absolute top-2 left-2" data-testid={`badge-category-${id}`}>
          {getCategoryLabel()}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < rating ? "fill-primary text-primary" : "text-muted-foreground"}`}
            />
          ))}
        </div>
        <p className="text-2xl font-bold text-primary" data-testid={`text-price-${id}`}>
          ${price}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gap-2" 
          onClick={handleAddToCart}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="w-4 h-4" />
          Agregar al Carrito
        </Button>
      </CardFooter>
    </Card>
  );
}

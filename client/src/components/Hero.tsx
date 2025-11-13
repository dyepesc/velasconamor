import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import heroImage from "@assets/generated_images/Candles_hero_image_f2a682ba.png";

export default function Hero() {
  const [, setLocation] = useLocation();

  return (
    <section className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" data-testid="text-hero-title">
          Un Regalo de Amor y Sentimientos
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8" data-testid="text-hero-subtitle">
          Cada vela cuenta una historia, iluminando momentos que importan y creando recuerdos que duran para siempre
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button 
            size="lg" 
            variant="outline"
            className="bg-background/20 backdrop-blur-md border-white/30 text-white hover:bg-background/30"
            onClick={() => setLocation("/candles")}
            data-testid="button-shop-candles"
          >
            Ver Nuestra Colección
          </Button>
        </div>
      </div>
    </section>
  );
}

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
            <h3 className="font-bold text-lg mb-4">Comprar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/candles" data-testid="link-footer-candles">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer">Todas las Velas</span>
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground hover:text-foreground cursor-pointer">Colecciones</span>
              </li>
              <li>
                <span className="text-muted-foreground hover:text-foreground cursor-pointer">Sets de Regalo</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Servicio al Cliente</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer">Información de Envío</li>
              <li className="hover:text-foreground cursor-pointer">Devoluciones</li>
              <li className="hover:text-foreground cursor-pointer">Contáctanos</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Acerca de</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer">Nuestra Historia</li>
              <li className="hover:text-foreground cursor-pointer">Sostenibilidad</li>
              <li className="hover:text-foreground cursor-pointer">Carreras</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Boletín</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Recibe actualizaciones sobre nuevos productos y ofertas especiales
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input 
                type="email" 
                placeholder="Ingresa tu correo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-newsletter"
              />
              <Button type="submit" className="w-full" data-testid="button-subscribe">
                Suscribirse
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
            © 2024 Velas con Amor. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

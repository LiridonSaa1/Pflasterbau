import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Calculator, Phone, ChevronDown } from "lucide-react";

import heroImage from "@assets/1529913492_1756729343233.jpg";

export default function Hero() {
  return (
    <section 
      className="relative text-white h-screen flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(5, 0, 128, 0.6), rgba(5, 0, 128, 0.6)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'bottom',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-accent">Herzlich Willkommen</span>
            </h1>
            <p className="text-xl text-gray-100 mb-8 leading-relaxed max-w-3xl mx-auto">
              Ihr zuverlässiger Partner für Pflasterbau und Natursteinarbeiten in Tettnang und Umgebung. 
              Über 18 Jahre Erfahrung und hunderte zufriedene Kunden.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  data-testid="hero-consultation-button"
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  Kostenlos beraten lassen
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-primary"
                data-testid="hero-phone-button"
              >
                <Phone className="mr-2 h-5 w-5" />
                +49 (0) 7542 - 9404843
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center">
            <ChevronDown className="h-8 w-8 text-white/80" />
            <div className="w-px h-12 bg-white/40 mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

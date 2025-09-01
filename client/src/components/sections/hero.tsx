import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Calculator, Phone, Award } from "lucide-react";

import heroImage from "@assets/videoframe_3599_1756727488750.png";

export default function Hero() {
  return (
    <section 
      className="relative text-white py-24 lg:py-32 min-h-[80vh] flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(5, 0, 128, 0.7), rgba(5, 0, 128, 0.7)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Professionelle 
              <span className="text-accent"> Pflasterarbeiten</span> 
              seit 2007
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
          
          <div className="mt-16">
            <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                <Award className="text-white text-xl" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">18+</p>
                <p className="text-sm text-gray-200">Jahre Erfahrung</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

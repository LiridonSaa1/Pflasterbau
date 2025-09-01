import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Calculator, Phone, Award } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-gradient text-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Professionelle 
              <span className="text-accent"> Pflasterarbeiten</span> 
              seit 2007
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Ihr zuverlässiger Partner für Pflasterbau und Natursteinarbeiten in Tettnang und Umgebung. 
              Über 18 Jahre Erfahrung und hunderte zufriedene Kunden.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900"
                data-testid="hero-phone-button"
              >
                <Phone className="mr-2 h-5 w-5" />
                +49 (0) 7542 - 9404843
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional paving construction work" 
              className="rounded-xl shadow-2xl w-full h-auto" 
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <Award className="text-white text-xl" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-accent">18+</p>
                  <p className="text-sm text-muted-foreground">Jahre Erfahrung</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

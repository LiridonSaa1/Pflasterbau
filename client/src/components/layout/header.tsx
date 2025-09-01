import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Hammer } from "lucide-react";

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Leistungen", href: "/services" },
    { name: "Projekte", href: "/projects" },
    { name: "Über uns", href: "/about" },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-white shadow-lg border-b border-border" 
        : "bg-transparent"
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2" data-testid="logo-link">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              isScrolled ? "bg-primary" : "bg-white/20 backdrop-blur-sm"
            }`}>
              <Hammer className={`text-xl ${
                isScrolled ? "text-primary-foreground" : "text-white"
              }`} />
            </div>
            <div>
              <h1 className={`text-2xl font-bold transition-colors ${
                isScrolled ? "text-foreground" : "text-white"
              }`}>Pflasterbau Tettnang</h1>
              <p className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground" : "text-gray-200"
              }`}>Seit 2007</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link 
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors ${
                  location === item.href 
                    ? (isScrolled ? "text-primary" : "text-accent") 
                    : (isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-accent")
                }`}
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/contact">
              <Button 
                className={isScrolled ? "" : "bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white hover:text-primary"}
                variant={isScrolled ? "default" : "outline"}
                data-testid="contact-button"
              >
                Kontakt
              </Button>
            </Link>
          </div>
          
          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="outline" 
                size="icon" 
                className={`md:hidden ${
                  isScrolled 
                    ? "" 
                    : "bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-primary"
                }`}
                data-testid="mobile-menu-trigger"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navigation.map((item) => (
                  <Link 
                    key={item.name}
                    href={item.href}
                    className={`text-lg font-medium transition-colors ${
                      location === item.href 
                        ? "text-primary" 
                        : "text-foreground hover:text-primary"
                    }`}
                    onClick={() => setIsOpen(false)}
                    data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full" data-testid="mobile-contact-button">
                    Kontakt
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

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
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-border" 
        : "bg-transparent"
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <div className={`transition-all duration-300 ${
              isScrolled ? "text-primary" : "text-white"
            }`}>
              <Hammer className="text-2xl" />
            </div>
            <div className={`transition-all duration-300 ${isScrolled ? "" : "hidden sm:block"}`}>
              <h1 className={`text-xl font-bold transition-colors ${
                isScrolled ? "text-foreground" : "text-white"
              }`}>Pflasterbau Tettnang</h1>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link 
                key={item.name}
                href={item.href}
                className={`font-medium text-sm uppercase tracking-wide transition-all duration-300 ${
                  location === item.href 
                    ? (isScrolled ? "text-primary border-b-2 border-primary pb-1" : "text-white border-b-2 border-white pb-1") 
                    : (isScrolled ? "text-gray-600 hover:text-primary" : "text-white/90 hover:text-white")
                }`}
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/contact" className="hidden sm:block">
              <Button 
                size="sm"
                className={`transition-all duration-300 ${
                  isScrolled 
                    ? "bg-primary hover:bg-primary/90 text-white" 
                    : "bg-white/20 backdrop-blur-sm text-white border-white/40 hover:bg-white hover:text-primary"
                }`}
                variant={isScrolled ? "default" : "outline"}
                data-testid="contact-button"
              >
                Kontakt
              </Button>
            </Link>
            
            {/* Mobile Navigation */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`lg:hidden p-2 ${
                    isScrolled 
                      ? "text-gray-600 hover:text-primary hover:bg-gray-100" 
                      : "text-white hover:text-white hover:bg-white/20"
                  }`}
                  data-testid="mobile-menu-trigger"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-6 mt-8">
                  {navigation.map((item) => (
                    <Link 
                      key={item.name}
                      href={item.href}
                      className={`text-lg font-medium transition-colors ${
                        location === item.href 
                          ? "text-primary border-l-4 border-primary pl-4" 
                          : "text-foreground hover:text-primary pl-4"
                      }`}
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Link href="/contact" onClick={() => setIsOpen(false)} className="pl-4">
                    <Button className="w-full" data-testid="mobile-contact-button">
                      Kontakt
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}

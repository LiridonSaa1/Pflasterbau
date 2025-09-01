import { Link } from "wouter";
import { Hammer, MapPin, Phone, Printer } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Hammer className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Pflasterbau Tettnang</h3>
                <p className="text-sm text-gray-400">Seit 2007</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Ihr zuverlässiger Partner für professionelle Pflasterarbeiten 
              und Natursteinverlegung in der Bodenseeregion.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Leistungen</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services" className="hover:text-accent transition-colors">Pflasterbau</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Natursteinarbeiten</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Lieferung & Verlegung</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Sanierungen</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Unternehmen</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/about" className="hover:text-accent transition-colors">Über uns</Link></li>
              <li><Link href="/projects" className="hover:text-accent transition-colors">Projekte</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Karriere</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">News</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontakt</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="text-accent mt-1 flex-shrink-0" size={16} />
                <p>Karlsdorfer Straße 56<br />88069 Tettnang</p>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="text-accent flex-shrink-0" size={16} />
                <p>+49 (0) 7542 - 9404843</p>
              </div>
              <div className="flex items-center space-x-2">
                <Printer className="text-accent flex-shrink-0" size={16} />
                <p>+49 7542 9404850</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Pflasterbau, Liefern & Verlegen GmbH & Co. KG. Alle Rechte vorbehalten.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/contact" className="hover:text-accent transition-colors">Impressum</Link>
              <Link href="/contact" className="hover:text-accent transition-colors">Datenschutz</Link>
              <Link href="/contact" className="hover:text-accent transition-colors">AGB</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

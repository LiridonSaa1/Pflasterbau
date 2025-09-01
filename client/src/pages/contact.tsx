import QuoteForm from "@/components/sections/quote-form";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Printer, Clock, Mail, Car } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Kontakt & Angebot
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sprechen Sie mit uns über Ihr Projekt. Wir beraten Sie kostenlos und erstellen 
              Ihnen ein unverbindliches Angebot. Ihr Traumhaus verdient das beste Fundament.
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <QuoteForm />

      {/* Contact Methods */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Weitere Kontaktmöglichkeiten</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Wählen Sie die für Sie passende Art der Kontaktaufnahme
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="text-primary text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Telefonische Beratung</h3>
                <p className="text-muted-foreground mb-6">
                  Rufen Sie uns direkt an für eine erste Beratung oder bei dringenden Fragen.
                </p>
                <Button className="w-full" data-testid="phone-contact-button">
                  +49 (0) 7542 - 9404843
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  Mo-Fr: 7:00-17:00 | Sa: 8:00-12:00
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="text-accent text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">E-Mail Anfrage</h3>
                <p className="text-muted-foreground mb-6">
                  Schicken Sie uns Ihre Anfrage per E-Mail mit Details zu Ihrem Projekt.
                </p>
                <Button 
                  variant="outline" 
                  className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  data-testid="email-contact-button"
                >
                  E-Mail senden
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  Antwort innerhalb von 24 Stunden
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Car className="text-primary text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Vor-Ort Termin</h3>
                <p className="text-muted-foreground mb-6">
                  Vereinbaren Sie einen kostenlosen Beratungstermin direkt bei Ihnen vor Ort.
                </p>
                <Button className="w-full" data-testid="onsite-contact-button">
                  Termin vereinbaren
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  Kostenlose Anfahrt im Umkreis
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location & Directions */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-6">So finden Sie uns</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Anschrift</h3>
                    <p className="text-muted-foreground">
                      Karlsdorfer Straße 56<br />
                      88069 Tettnang<br />
                      Deutschland
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Car className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Anfahrt mit dem Auto</h3>
                    <p className="text-muted-foreground">
                      Von der A96 Ausfahrt Tettnang nehmen und der Beschilderung 
                      Richtung Ortsmitte folgen. Parkplätze sind vorhanden.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Öffnungszeiten</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Montag - Freitag: 7:00 - 17:00 Uhr</p>
                      <p>Samstag: 8:00 - 12:00 Uhr</p>
                      <p>Sonntag: Geschlossen</p>
                      <p className="text-sm mt-2 text-primary">
                        Notfall-Service nach Vereinbarung
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <Card className="overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="mx-auto mb-4 h-12 w-12" />
                    <p className="text-lg font-semibold">Karte wird geladen...</p>
                    <p className="text-sm">Karlsdorfer Straße 56, 88069 Tettnang</p>
                  </div>
                </div>
              </Card>
              
              <div className="mt-6 text-center">
                <Button 
                  variant="outline" 
                  className="w-full"
                  data-testid="open-maps-button"
                >
                  In Google Maps öffnen
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Unser Einzugsgebiet</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Wir sind in der gesamten Bodenseeregion für Sie da. Bei größeren Projekten 
              erweitern wir gerne unseren Radius.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { city: "Tettnang", distance: "Hauptsitz", description: "Unser Standort" },
              { city: "Friedrichshafen", distance: "8 km", description: "Regelmäßige Projekte" },
              { city: "Ravensburg", distance: "15 km", description: "Häufige Aufträge" },
              { city: "Überlingen", distance: "12 km", description: "Bodenseekreis" },
              { city: "Konstanz", distance: "25 km", description: "Größere Projekte" },
              { city: "Markdorf", distance: "10 km", description: "Stammkunden" },
              { city: "Wangen", distance: "20 km", description: "Nach Absprache" },
              { city: "Bregenz", distance: "30 km", description: "Österreich" }
            ].map((location, index) => (
              <Card key={location.city} className="text-center p-4">
                <CardContent className="p-0">
                  <h3 className="font-semibold">{location.city}</h3>
                  <p className="text-primary text-sm font-medium">{location.distance}</p>
                  <p className="text-xs text-muted-foreground">{location.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-lg text-muted-foreground mb-4">
              Ihr Ort ist nicht dabei? Fragen Sie uns gerne!
            </p>
            <Button data-testid="check-service-area-button">
              Verfügbarkeit anfragen
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertQuoteRequestSchema, type InsertQuoteRequest } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Printer, Clock, Send, Wrench } from "lucide-react";

export default function QuoteForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertQuoteRequest>({
    resolver: zodResolver(insertQuoteRequestSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      projectType: "",
      description: "",
    },
  });

  const createQuoteRequest = useMutation({
    mutationFn: async (data: InsertQuoteRequest) => {
      const response = await apiRequest("POST", "/api/quote-requests", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Anfrage erfolgreich gesendet",
        description: "Vielen Dank für Ihre Anfrage! Wir melden uns zeitnah bei Ihnen.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/quote-requests"] });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Fehler beim Senden",
        description: "Es gab ein Problem beim Senden Ihrer Anfrage. Bitte versuchen Sie es erneut.",
      });
    },
  });

  const onSubmit = (data: InsertQuoteRequest) => {
    createQuoteRequest.mutate(data);
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">Kostenloses Angebot anfordern</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Erzählen Sie uns von Ihrem Projekt und wir erstellen Ihnen ein 
              unverbindliches Angebot. Die Beratung ist kostenlos.
            </p>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="quote-form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vorname</FormLabel>
                        <FormControl>
                          <Input placeholder="Max" {...field} data-testid="input-firstName" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nachname</FormLabel>
                        <FormControl>
                          <Input placeholder="Mustermann" {...field} data-testid="input-lastName" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-Mail</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="max.mustermann@email.de" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefon</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="+49 123 456 789" {...field} data-testid="input-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="projectType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Art des Projekts</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-projectType">
                            <SelectValue placeholder="Projektart auswählen" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="einfahrt">Einfahrt pflastern</SelectItem>
                          <SelectItem value="terrasse">Terrasse anlegen</SelectItem>
                          <SelectItem value="gehweg">Gehweg pflastern</SelectItem>
                          <SelectItem value="naturstein">Natursteinarbeiten</SelectItem>
                          <SelectItem value="reparatur">Reparatur/Sanierung</SelectItem>
                          <SelectItem value="sonstiges">Sonstiges</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Projektbeschreibung</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={4} 
                          placeholder="Beschreiben Sie Ihr Projekt..." 
                          className="resize-none"
                          {...field} 
                          data-testid="textarea-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={createQuoteRequest.isPending}
                  data-testid="submit-quote-request"
                >
                  <Send className="mr-2 h-5 w-5" />
                  {createQuoteRequest.isPending ? "Wird gesendet..." : "Angebot anfordern"}
                </Button>
              </form>
            </Form>
          </div>
          
          <div>
            <Card className="p-8 shadow-lg mb-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold mb-6">Kontaktinformationen</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MapPin className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Adresse</p>
                      <p className="text-muted-foreground">Karlsdorfer Straße 56<br />88069 Tettnang</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Phone className="text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold">Telefon</p>
                      <p className="text-muted-foreground">+49 (0) 7542 - 9404843</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Printer className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Printer</p>
                      <p className="text-muted-foreground">+49 7542 9404850</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Clock className="text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold">Öffnungszeiten</p>
                      <p className="text-muted-foreground">Mo-Fr: 7:00-17:00<br />Sa: 8:00-12:00</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-primary text-primary-foreground p-6">
              <CardContent className="p-0">
                <h4 className="text-xl font-bold mb-3">
                  <Wrench className="inline mr-2" />
                  Notfall-Service
                </h4>
                <p className="mb-4">
                  Schnelle Hilfe bei dringenden Reparaturen und Notfällen.
                </p>
                <Button 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-gray-100"
                  data-testid="emergency-call-button"
                >
                  Jetzt anrufen
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

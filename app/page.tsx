"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { FloatingShapes } from "@/components/floating-shapes"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ProductCard } from "@/components/product-card"
import { MessageCircle, Instagram, Facebook, ShoppingBag, Sparkles, TrendingUp, Package } from "lucide-react"

export default function BoutiquePage() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const products = [
    {
      title: "Vestido Evening Bliss",
      price: "$1,299",
      image: "/elegant-black-evening-dress-on-model-fashion-edito.jpg",
      category: "Vestidos",
    },
    {
      title: "Blazer Milano",
      price: "$1,899",
      image: "/beige-tailored-blazer-minimalist-fashion-photograp.jpg",
      category: "Sacos",
    },
    {
      title: "Set Athena",
      price: "$999",
      image: "/white-two-piece-set-luxury-fashion-editorial.jpg",
      category: "Conjuntos",
    },
    {
      title: "Palazzo Noir",
      price: "$899",
      image: "/black-wide-leg-pants-minimal-fashion-studio.jpg",
      category: "Pantalones",
    },
    {
      title: "Blusa Seda Luna",
      price: "$799",
      image: "/silk-blouse-cream-color-elegant-fashion-flat-lay.jpg",
      category: "Blusas",
    },
    {
      title: "Abrigo Cashmere",
      price: "$2,499",
      image: "/camel-cashmere-coat-luxury-winter-fashion.jpg",
      category: "Abrigos",
    },
  ]

  const lookbook = [
    "/fashion-editorial-lookbook-minimalist-outfit-beige.jpg",
    "/luxury-fashion-photography-black-outfit-editorial-.jpg",
    "/elegant-white-outfit-fashion-shoot-minimalist-back.jpg",
    "/neutral-tones-fashion-editorial-modern-boutique-st.jpg",
    "/fashion-accessories-flat-lay-luxury-jewelry-minima.jpg",
  ]

  const testimonials = [
    {
      name: "María González",
      text: "La calidad de las prendas es excepcional. Cada pieza es única y el servicio personalizado hace toda la diferencia.",
      rating: 5,
    },
    {
      name: "Ana Martínez",
      text: "Me encanta la exclusividad de sus colecciones. Siempre encuentro algo perfecto para cada ocasión.",
      rating: 5,
    },
    {
      name: "Sofia Ramírez",
      text: "El mejor lugar para encontrar piezas elegantes y atemporales. La atención por WhatsApp es súper rápida y profesional.",
      rating: 5,
    },
  ]

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <FloatingShapes />

      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-20 items-center justify-between px-6 lg:px-12">
          <div className="font-light text-2xl tracking-tight">
            <span className="font-medium">Élite</span> Boutique
          </div>

          <div className="hidden md:flex items-center gap-8 font-mono text-sm">
            <a href="#catalogo" className="transition-colors hover:text-accent">
              Catálogo
            </a>
            <a href="#coleccion" className="transition-colors hover:text-accent">
              Colección
            </a>
            <a href="#lookbook" className="transition-colors hover:text-accent">
              Lookbook
            </a>
            <a href="#contacto" className="transition-colors hover:text-accent">
              Contacto
            </a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button size="icon" variant="ghost">
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with parallax */}
        <div
          className="absolute inset-0 z-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <img src="/elegant-fashion-model-neutral-tones-minimalist-stu.jpg" alt="Hero" className="h-[120%] w-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
        </div>

        {/* Hero content */}
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
          <div className="animate-in fade-in-up duration-1000">
            <h1 className="mb-6 text-6xl md:text-8xl lg:text-9xl font-light tracking-tighter text-balance leading-[0.9]">
              Elegancia que
              <br />
              se <span className="font-medium italic">siente.</span>
              <br />
              Estilo que habla.
            </h1>
          </div>

          <div className="animate-in fade-in-up duration-1000 delay-200">
            <p className="mb-12 font-mono text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Boutique moderna con diseños únicos para cada estilo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in-up duration-1000 delay-400">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-mono transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver Catálogo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 px-8 py-6 text-lg font-mono transition-all duration-300 hover:scale-105 hover:bg-accent hover:border-accent hover:text-accent-foreground bg-transparent"
              onClick={() => window.open("https://wa.me/1234567890", "_blank")}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-12 w-6 rounded-full border-2 border-muted-foreground/30 p-1">
            <div className="h-2 w-2 mx-auto rounded-full bg-muted-foreground/50" />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <ScrollReveal>
        <section className="relative py-32 bg-secondary/20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-light mb-8 text-balance">
                  Diseñado para <span className="font-medium italic">ti</span>
                </h2>
                <div className="space-y-6 font-mono text-muted-foreground">
                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <Package className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1 text-lg">Envíos locales</h3>
                      <p className="text-sm">Entrega rápida y segura en toda la ciudad</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <Sparkles className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1 text-lg">Nuevas colecciones</h3>
                      <p className="text-sm">Piezas exclusivas cada semana</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <MessageCircle className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1 text-lg">Pagos por WhatsApp</h3>
                      <p className="text-sm">Proceso de compra simple y directo</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <TrendingUp className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1 text-lg">Diseños exclusivos</h3>
                      <p className="text-sm">Piezas únicas que no encontrarás en otro lugar</p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="relative h-[600px] rounded-sm overflow-hidden"
                style={{
                  transform: `translateY(${scrollY * 0.1}px)`,
                  transition: "transform 0.1s ease-out",
                }}
              >
                <img src="/luxury-fashion-detail-fabric-texture-minimal-beige.jpg" alt="Benefits" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Catalog Section */}
      <ScrollReveal delay={100}>
        <section id="catalogo" className="relative py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="mb-16 text-center">
              <h2 className="text-5xl md:text-7xl font-light mb-4 text-balance">
                Nuestra <span className="font-medium italic">Colección</span>
              </h2>
              <p className="font-mono text-muted-foreground max-w-2xl mx-auto">
                Descubre piezas cuidadosamente seleccionadas para cada momento especial
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <ProductCard {...product} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Lookbook Gallery */}
      <ScrollReveal>
        <section id="lookbook" className="relative py-32 bg-secondary/20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="mb-16 text-center">
              <h2 className="text-5xl md:text-7xl font-light mb-4">
                <span className="font-medium italic">Lookbook</span>
              </h2>
              <p className="font-mono text-muted-foreground">Inspiración y estilo en cada imagen</p>
            </div>

            <div className="relative overflow-hidden">
              <div
                className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar"
                style={{ scrollbarWidth: "none" }}
              >
                {lookbook.map((image, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[80vw] md:w-[40vw] lg:w-[30vw] snap-center group cursor-pointer"
                  >
                    <div className="relative h-[70vh] rounded-sm overflow-hidden">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`Lookbook ${index + 1}`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Featured Collection */}
      <ScrollReveal delay={200}>
        <section id="coleccion" className="relative py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative h-[70vh] rounded-sm overflow-hidden order-2 lg:order-1">
                <img src="/fashion-editorial-magazine-style-luxury-outfit-neu.jpg" alt="Featured" className="h-full w-full object-cover" />
              </div>

              <div className="order-1 lg:order-2">
                <p className="font-mono text-sm uppercase tracking-wider text-accent mb-4">Colección Destacada</p>
                <h2 className="text-5xl md:text-6xl font-light mb-6 text-balance">
                  Winter <span className="font-medium italic">Essentials</span>
                </h2>
                <p className="font-mono text-lg text-muted-foreground mb-8 leading-relaxed">
                  Piezas atemporales que definen tu estilo. Nuestra colección de invierno combina elegancia clásica con
                  toques modernos para crear looks inolvidables.
                </p>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-mono transition-all duration-300 hover:scale-105"
                >
                  Explorar Colección
                </Button>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Testimonials */}
      <ScrollReveal>
        <section className="relative py-32 bg-secondary/20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="mb-16 text-center">
              <h2 className="text-5xl md:text-7xl font-light mb-4">
                Lo que dicen <span className="font-medium italic">nuestras clientas</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <ScrollReveal key={index} delay={index * 150}>
                  <div className="bg-card p-8 rounded-sm border border-border/40 hover:border-accent/40 transition-all duration-300 hover:shadow-xl">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-accent text-xl">
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="font-mono text-muted-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA Final */}
      <ScrollReveal>
        <section id="contacto" className="relative py-32 overflow-hidden">
          <div
            className="absolute inset-0 z-0 opacity-40"
            style={{
              backgroundImage:
                "url(/placeholder.svg?height=800&width=1920&query=luxury+fabric+texture+linen+beige+minimal)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background z-0" />

          <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-6xl md:text-8xl font-light mb-8 text-balance">
              Lleva tu estilo al
              <br />
              <span className="font-medium italic">siguiente nivel.</span>
            </h2>
            <p className="font-mono text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Descubre piezas únicas y recibe atención personalizada
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-8 text-xl font-mono transition-all duration-300 hover:scale-105"
              onClick={() => window.open("https://wa.me/1234567890", "_blank")}
            >
              <MessageCircle className="mr-3 h-6 w-6" />
              Contactar por WhatsApp
            </Button>
          </div>
        </section>
      </ScrollReveal>

      {/* Footer */}
      <footer className="relative border-t border-border/40 py-16 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-light mb-4">
                <span className="font-medium">Élite</span> Boutique
              </h3>
              <p className="font-mono text-sm text-muted-foreground">
                Elegancia que se siente.
                <br />
                Estilo que habla.
              </p>
            </div>

            <div>
              <h4 className="font-mono text-sm uppercase tracking-wider mb-4">Navegación</h4>
              <div className="space-y-2 font-mono text-sm">
                <a href="#catalogo" className="block text-muted-foreground hover:text-accent transition-colors">
                  Catálogo
                </a>
                <a href="#coleccion" className="block text-muted-foreground hover:text-accent transition-colors">
                  Colección
                </a>
                <a href="#lookbook" className="block text-muted-foreground hover:text-accent transition-colors">
                  Lookbook
                </a>
                <a href="#contacto" className="block text-muted-foreground hover:text-accent transition-colors">
                  Contacto
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-sm uppercase tracking-wider mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <Button
                  size="icon"
                  variant="outline"
                  className="hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all bg-transparent"
                >
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all bg-transparent"
                >
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all bg-transparent"
                >
                  <MessageCircle className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border/40 text-center font-mono text-sm text-muted-foreground">
            © 2025 Élite Boutique. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

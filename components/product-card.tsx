"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

interface ProductCardProps {
  title: string
  price: string
  image: string
  category?: string
}

export function ProductCard({ title, price, image, category }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hola! Me interesa: ${title} - ${price}`)
    window.open(`https://wa.me/1234567890?text=${message}`, "_blank")
  }

  return (
    <div
      className="group relative overflow-hidden rounded-sm bg-card transition-all duration-500 hover:shadow-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? "perspective(1000px) rotateX(2deg) rotateY(-2deg) scale(1.02)" : "none",
        transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <div className="aspect-[3/4] overflow-hidden bg-muted/30">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        {category && (
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">{category}</p>
        )}
        <h3 className="mb-2 text-xl font-light text-foreground">{title}</h3>
        <p className="mb-4 font-mono text-lg font-medium text-foreground">{price}</p>

        <Button
          onClick={handleWhatsApp}
          className="w-full bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-105"
        >
          <MessageCircle className="mr-2 h-4 w-4" />
          Consultar por WhatsApp
        </Button>
      </div>

      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
    </div>
  )
}

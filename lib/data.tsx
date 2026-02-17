import { Scissors, Sparkles, Heart, Star } from "lucide-react"

export const services = [
  { name: "Corte y Peinado", price: "$45.000", duration: "60 min", icon: Scissors },
  { name: "Coloración", price: "$85.000", duration: "120 min", icon: Sparkles },
  { name: "Tratamiento Capilar", price: "$35.000", duration: "45 min", icon: Heart },
  { name: "Peinado Especial", price: "$55.000", duration: "90 min", icon: Star },
]

export const instagramPosts = [
  { id: 1, image: "/placeholder.svg?height=300&width=300", likes: 245 },
  { id: 2, image: "/placeholder.svg?height=300&width=300", likes: 189 },
  { id: 3, image: "/placeholder.svg?height=300&width=300", likes: 312 },
  { id: 4, image: "/placeholder.svg?height=300&width=300", likes: 156 },
]

export const reviews = [
  {
    name: "María González",
    rating: 5,
    text: "¡Increíble experiencia! El ambiente es súper relajante y el resultado fue perfecto.",
  },
  {
    name: "Ana Rodríguez",
    rating: 5,
    text: "La mejor colorista de la ciudad. Siempre logra exactamente lo que quiero.",
  },
  { name: "Sofía López", rating: 5, text: "El salón tiene una decoración hermosa y el servicio es excepcional." },
]

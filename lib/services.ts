import { Scissors, Sparkles, Heart, Star, type LucideIcon } from "lucide-react"

export interface Service {
  name: string
  price: string
  duration: string
  icon: LucideIcon
}

export const services: Service[] = [
  { name: "Corte y Peinado", price: "$45.000", duration: "60 min", icon: Scissors },
  { name: "Coloración", price: "$85.000", duration: "120 min", icon: Sparkles },
  { name: "Tratamiento Capilar", price: "$35.000", duration: "45 min", icon: Heart },
  { name: "Peinado Especial", price: "$55.000", duration: "90 min", icon: Star },
]

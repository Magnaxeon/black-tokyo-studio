"use client"

import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"

interface HeroSectionProps {
  setIsBookingOpen: (value: boolean) => void
}

export function HeroSection({ setIsBookingOpen }: HeroSectionProps) {
  return (
    <section className="relative z-10 py-20 text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-bold text-gray-800 mb-4">
          Bienvenida/o a
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
            {" "}
            BLACK TOKYO STUDIO
          </span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Donde la elegancia japonesa se encuentra con el arte capilar. Experimenta la belleza en cada detalle.
        </p>
        <Button
          onClick={() => setIsBookingOpen(true)}
          size="lg"
          className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-3 text-lg"
        >
          <Calendar className="w-5 h-5 mr-2" />
          Reservar Cita
        </Button>
      </div>
    </section>
  )
}

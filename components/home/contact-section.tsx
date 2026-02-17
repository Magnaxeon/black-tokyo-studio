"use client"

import { Button } from "@/components/ui/button"
import { Calendar, MessageCircle } from "lucide-react"
import Link from "next/link"

interface ContactSectionProps {
  setIsBookingOpen: (value: boolean) => void
}

export function ContactSection({ setIsBookingOpen }: ContactSectionProps) {
  return (
    <section className="relative z-10 py-16">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-8">¿Lista para tu transformación?</h3>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setIsBookingOpen(true)}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Reservar Ahora
          </Button>
          <Link href="https://wa.me/+56964030814" target="_blank">
            <Button
              size="lg"
              variant="outline"
              className="border-green-500 text-green-600 hover:bg-green-50 w-full sm:w-auto bg-transparent"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Escribir por WhatsApp
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

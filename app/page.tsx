"use client"

import { useState } from "react"
import { BookingModal } from "@/components/booking-modal"
import { AdminPanel } from "@/components/admin-panel"
import { CherryBlossoms } from "@/components/cherry-blossoms"
import { Header } from "@/components/home/header"
import { HeroSection } from "@/components/home/hero-section"
import { ServicesSection } from "@/components/home/services-section"
import { InstagramSection } from "@/components/home/instagram-section"
import { ReviewsSection } from "@/components/home/reviews-section"
import { ContactSection } from "@/components/home/contact-section"
import { FooterSection } from "@/components/home/footer-section"

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white relative overflow-hidden">
      <CherryBlossoms />

      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} setIsAdminOpen={setIsAdminOpen} />

      <HeroSection setIsBookingOpen={setIsBookingOpen} />

      <ServicesSection />

      <InstagramSection />

      <ReviewsSection />

      <ContactSection setIsBookingOpen={setIsBookingOpen} />

      <FooterSection />

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Scissors } from "lucide-react"

interface HeaderProps {
  isLoggedIn: boolean
  setIsLoggedIn: (value: boolean) => void
  setIsAdminOpen: (value: boolean) => void
}

export function Header({ isLoggedIn, setIsLoggedIn, setIsAdminOpen }: HeaderProps) {
  return (
    <header className="relative z-10 bg-white/80 backdrop-blur-sm border-b border-pink-100">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
            <Scissors className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">BLACK TOKYO STUDIO</h1>
            <p className="text-sm text-pink-600"></p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {!isLoggedIn ? (
            <button
              onClick={() => {
                const email = prompt("Email de administrador:")
                if (email === "marjourieraleman@gmail.com") {
                  // Cambia por tu email real
                  setIsLoggedIn(true)
                } else if (email) {
                  alert("Acceso denegado")
                }
              }}
              className="text-pink-300 hover:text-pink-500 transition-colors p-2 rounded-full hover:bg-pink-50"
              title="Admin"
            >
              <span className="text-2xl">🌸</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <Button onClick={() => setIsAdminOpen(true)} className="bg-pink-500 hover:bg-pink-600 text-white">
                Panel Admin
              </Button>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="text-pink-300 hover:text-pink-500 transition-colors p-1"
                title="Cerrar sesión"
              >
                <span className="text-lg">✕</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

import { Scissors, Instagram, MapPin, MessageCircle } from "lucide-react"
import Link from "next/link"

export function FooterSection() {
  return (
    <footer className="relative z-10 bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
            <Scissors className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold">BLACK TOKYO STUDIO</span>
        </div>
        <p className="text-gray-400 mb-4">Donde la elegancia japonesa se encuentra con el arte capilar</p>
        <div className="flex justify-center space-x-6">
          <Link
            href="https://www.instagram.com/blacktokyo.hairstudio/?hl=es-la"
            target="_blank"
            className="text-gray-400 hover:text-pink-400"
          >
            <Instagram className="w-5 h-5" />
          </Link>
          <Link
            href="https://maps.app.goo.gl/9gUYNf74mPCfA34v9"
            target="_blank"
            className="text-gray-400 hover:text-pink-400"
          >
            <MapPin className="w-5 h-5" />
          </Link>
          <Link href="https://wa.me/+56964030814" target="_blank" className="text-gray-400 hover:text-green-400">
            <MessageCircle className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

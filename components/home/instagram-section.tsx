import { instagramPosts } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"
import { Instagram, Heart } from "lucide-react"
import { Card } from "@/components/ui/card"

export function InstagramSection() {
  return (
    <section className="relative z-10 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Síguenos en Instagram</h3>
          <Link
            href="https://www.instagram.com/blacktokyo.hairstudio/?hl=es-la"
            target="_blank"
            className="inline-flex items-center text-pink-600 hover:text-pink-700"
          >
            <Instagram className="w-5 h-5 mr-2" />
            @blacktokyo.hairstudio
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {instagramPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden border-pink-100 hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt="Instagram post"
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded-full text-sm flex items-center">
                  <Heart className="w-4 h-4 mr-1 fill-current" />
                  {post.likes}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

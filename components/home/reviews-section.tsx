import { reviews } from "@/lib/data"
import Link from "next/link"
import { Star, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ReviewsSection() {
  return (
    <section className="relative z-10 py-16 bg-white/50">
      <div className="container mx-auto px-4">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Lo que dicen nuestras clientas</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="border-pink-100">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                    <span className="text-pink-600 font-semibold">{review.name[0]}</span>
                  </div>
                  <div>
                    <CardTitle className="text-sm">{review.name}</CardTitle>
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">{review.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="https://maps.app.goo.gl/9gUYNf74mPCfA34v9" target="_blank">
            <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50 bg-transparent">
              <MapPin className="w-4 h-4 mr-2" />
              Ver más reseñas en Google
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

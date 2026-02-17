"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

const upcomingBookings = [
  { id: 1, client: "María González", service: "Coloración", date: "2024-01-15", time: "10:00", status: "confirmed" },
  { id: 2, client: "Ana Rodríguez", service: "Corte y Peinado", date: "2024-01-15", time: "14:00", status: "pending" },
  { id: 3, client: "Sofía López", service: "Tratamiento", date: "2024-01-16", time: "09:00", status: "confirmed" },
]

export function BookingsTab() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Próximas Reservas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{booking.client}</p>
                  <p className="text-sm text-gray-600">{booking.service}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {booking.date}
                    <Clock className="w-4 h-4 ml-3 mr-1" />
                    {booking.time}
                  </div>
                </div>
                <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>
                  {booking.status === "confirmed" ? "Confirmada" : "Pendiente"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

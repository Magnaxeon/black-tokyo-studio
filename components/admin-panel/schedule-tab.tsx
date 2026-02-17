"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const weekDays = [
  { id: "monday", name: "Lunes", enabled: true },
  { id: "tuesday", name: "Martes", enabled: true },
  { id: "wednesday", name: "Miércoles", enabled: true },
  { id: "thursday", name: "Jueves", enabled: true },
  { id: "friday", name: "Viernes", enabled: true },
  { id: "saturday", name: "Sábado", enabled: true },
  { id: "sunday", name: "Domingo", enabled: false },
]

export function ScheduleTab() {
  const [workingHours, setWorkingHours] = useState({
    start: "09:00",
    end: "18:00",
  })
  const [daySettings, setDaySettings] = useState(weekDays)

  const toggleDay = (dayId: string) => {
    setDaySettings((prev) => prev.map((day) => (day.id === dayId ? { ...day, enabled: !day.enabled } : day)))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Horario de Trabajo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start-time">Hora de inicio</Label>
              <Input
                id="start-time"
                type="time"
                value={workingHours.start}
                onChange={(e) => setWorkingHours({ ...workingHours, start: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="end-time">Hora de cierre</Label>
              <Input
                id="end-time"
                type="time"
                value={workingHours.end}
                onChange={(e) => setWorkingHours({ ...workingHours, end: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Días de Trabajo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {daySettings.map((day) => (
              <div key={day.id} className="flex items-center justify-between">
                <Label htmlFor={day.id} className="text-sm font-medium">
                  {day.name}
                </Label>
                <Switch id={day.id} checked={day.enabled} onCheckedChange={() => toggleDay(day.id)} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Button className="w-full bg-pink-500 hover:bg-pink-600">Sincronizar con Google Calendar</Button>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function SettingsTab() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Configuración de Servicios</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">Aquí podrás editar los servicios, precios y duraciones.</p>
          <Button variant="outline">Editar Servicios</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Integración con Instagram</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            Conecta tu cuenta de Instagram para mostrar automáticamente tus últimas publicaciones.
          </p>
          <Button variant="outline">Conectar Instagram</Button>
        </CardContent>
      </Card>
    </div>
  )
}

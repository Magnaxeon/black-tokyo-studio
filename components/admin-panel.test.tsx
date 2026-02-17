import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { AdminPanel } from './admin-panel'

describe('AdminPanel', () => {
  it('should render the admin panel when open', () => {
    render(<AdminPanel isOpen={true} onClose={() => {}} />)
    expect(screen.getByText('Panel de Administración - BLACK TOKYO STUDIO')).toBeInTheDocument()
  })

  it('should not render the admin panel when closed', () => {
    render(<AdminPanel isOpen={false} onClose={() => {}} />)
    expect(screen.queryByText('Panel de Administración - BLACK TOKYO STUDIO')).not.toBeInTheDocument()
  })

  it('should render default tab (Schedule) correctly', () => {
    render(<AdminPanel isOpen={true} onClose={() => {}} />)

    // Check tab trigger state
    const scheduleTab = screen.getByRole('tab', { name: /horarios/i })
    expect(scheduleTab).toHaveAttribute('data-state', 'active')

    // Check content
    expect(screen.getByText('Horario de Trabajo')).toBeInTheDocument()
    expect(screen.getByText('Días de Trabajo')).toBeInTheDocument()
  })

  it('should switch content on tab click', async () => {
    const user = userEvent.setup()
    render(<AdminPanel isOpen={true} onClose={() => {}} />)

    // Switch to Bookings
    const bookingsTab = screen.getByRole('tab', { name: /reservas/i })
    await user.click(bookingsTab)
    await waitFor(() => {
      expect(bookingsTab).toHaveAttribute('data-state', 'active')
      expect(screen.getByText('Próximas Reservas')).toBeInTheDocument()
    })

    // Switch to Settings
    const settingsTab = screen.getByRole('tab', { name: /configuración/i })
    await user.click(settingsTab)
    await waitFor(() => {
      expect(settingsTab).toHaveAttribute('data-state', 'active')
      expect(screen.getByText('Configuración de Servicios')).toBeInTheDocument()
    })

    // Switch to Analytics
    const analyticsTab = screen.getByRole('tab', { name: /estadísticas/i })
    await user.click(analyticsTab)
    await waitFor(() => {
      expect(analyticsTab).toHaveAttribute('data-state', 'active')
      expect(screen.getByText('Ingresos estimados')).toBeInTheDocument()
    })
  })
})

import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { AdminPanel } from '../admin-panel'

// Mock Lucide icons to avoid rendering SVG issues
vi.mock('lucide-react', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    Calendar: () => <span data-testid="calendar-icon">Calendar</span>,
    Users: () => <span data-testid="users-icon">Users</span>,
    Settings: () => <span data-testid="settings-icon">Settings</span>,
    BarChart3: () => <span data-testid="barchart-icon">BarChart3</span>,
    Clock: () => <span data-testid="clock-icon">Clock</span>,
  }
})

describe('AdminPanel', () => {
  it('renders correctly when isOpen is true', () => {
    render(<AdminPanel isOpen={true} onClose={() => {}} />)

    // Check if the dialog title is visible
    expect(screen.getByText('Panel de Administración - BLACK TOKYO STUDIO')).toBeInTheDocument()
  })

  it('renders nothing when isOpen is false', () => {
    render(<AdminPanel isOpen={false} onClose={() => {}} />)
    expect(screen.queryByText('Panel de Administración - BLACK TOKYO STUDIO')).not.toBeInTheDocument()
  })

  it('renders the "Horarios" tab by default', () => {
    render(<AdminPanel isOpen={true} onClose={() => {}} />)

    // Check if "Horarios" content is visible
    expect(screen.getByText('Horario de Trabajo')).toBeInTheDocument()

    // Check if other tabs are NOT visible
    expect(screen.queryByText('Próximas Reservas')).not.toBeInTheDocument()
  })

  it('switches to "Reservas" tab', async () => {
    const user = userEvent.setup()
    render(<AdminPanel isOpen={true} onClose={() => {}} />)

    // Find and click the "Reservas" tab
    const reservasTab = screen.getByRole('tab', { name: /reservas/i })
    await user.click(reservasTab)

    // Check if "Próximas Reservas" content is visible
    expect(await screen.findByText('Próximas Reservas')).toBeInTheDocument()

    // Check if "Horarios" content is hidden
    expect(screen.queryByText('Horario de Trabajo')).not.toBeInTheDocument()
  })

  it('switches to "Configuración" tab', async () => {
    const user = userEvent.setup()
    render(<AdminPanel isOpen={true} onClose={() => {}} />)

    // Find and click the "Configuración" tab
    const configTab = screen.getByRole('tab', { name: /configuración/i })
    await user.click(configTab)

    // Check if "Configuración de Servicios" content is visible
    expect(await screen.findByText('Configuración de Servicios')).toBeInTheDocument()
  })

  it('switches to "Estadísticas" tab', async () => {
    const user = userEvent.setup()
    render(<AdminPanel isOpen={true} onClose={() => {}} />)

    // Find and click the "Estadísticas" tab
    const statsTab = screen.getByRole('tab', { name: /estadísticas/i })
    await user.click(statsTab)

    // Check if "Reservas este mes" content is visible
    expect(await screen.findByText('Reservas este mes')).toBeInTheDocument()
  })
})

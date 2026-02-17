import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BookingModal } from './booking-modal'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'

// Mock the props
const onClose = vi.fn()
const defaultProps = {
  isOpen: true,
  onClose,
}

// Mock ResizeObserver which is often needed for UI components (like ScrollArea in Dialog)
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe('BookingModal', () => {
  it('renders step 1 initially', () => {
    render(<BookingModal {...defaultProps} />)
    expect(screen.getByText('Selecciona tu servicio')).toBeInTheDocument()
    // "Continuar" should be disabled initially
    const continueBtn = screen.getByRole('button', { name: /continuar/i })
    expect(continueBtn).toBeDisabled()
  })

  it('allows selecting a service and moving to step 2', async () => {
    const user = userEvent.setup()
    render(<BookingModal {...defaultProps} />)

    // Find a service card and click it.
    // Note: The card content structure might require specific query.
    // We search for text "Corte y Peinado" which is in the card.
    const serviceName = screen.getByText('Corte y Peinado')
    await user.click(serviceName)

    // "Continuar" should be enabled
    const continueBtn = screen.getByRole('button', { name: /continuar/i })
    expect(continueBtn).toBeEnabled()

    // Click continue
    await user.click(continueBtn)

    // Expect step 2 (Calendar)
    expect(screen.getByText('Selecciona fecha y hora')).toBeInTheDocument()
  })

  it('allows navigating back from step 2', async () => {
    const user = userEvent.setup()
    render(<BookingModal {...defaultProps} />)

    // Go to step 2
    await user.click(screen.getByText('Corte y Peinado'))
    await user.click(screen.getByRole('button', { name: /continuar/i }))

    // Click "Atrás"
    const backBtn = screen.getByRole('button', { name: /atrás/i })
    await user.click(backBtn)

    // Expect step 1
    expect(screen.getByText('Selecciona tu servicio')).toBeInTheDocument()
  })
})

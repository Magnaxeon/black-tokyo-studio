import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import HomePage from './page'
import React from 'react'

// Mock Next.js components
vi.mock('next/image', () => ({
  default: (props: any) => <img {...props} />,
}))

vi.mock('next/link', () => ({
  default: (props: any) => <a {...props}>{props.children}</a>,
}))

// Mock child components to isolate the test
vi.mock('@/components/booking-modal', () => ({
  BookingModal: () => <div data-testid="booking-modal" />,
}))
vi.mock('@/components/admin-panel', () => ({
  AdminPanel: () => <div data-testid="admin-panel" />,
}))
vi.mock('@/components/cherry-blossoms', () => ({
  CherryBlossoms: () => <div data-testid="cherry-blossoms" />,
}))

describe('HomePage Admin Login', () => {
  let originalPrompt: any
  let originalAlert: any

  beforeEach(() => {
    originalPrompt = window.prompt
    originalAlert = window.alert

    // Default mock implementations
    window.prompt = vi.fn()
    window.alert = vi.fn()
  })

  afterEach(() => {
    // Restore original implementations
    window.prompt = originalPrompt
    window.alert = originalAlert
    vi.clearAllMocks()
  })

  it('renders the admin login button (flower icon)', () => {
    render(<HomePage />)
    const adminButton = screen.getByTitle('Admin')
    expect(adminButton).toBeTruthy()
  })

  it('shows prompt when admin button is clicked', () => {
    render(<HomePage />)

    const adminButton = screen.getByTitle('Admin')
    fireEvent.click(adminButton)

    expect(window.prompt).toHaveBeenCalledWith('Email de administrador:')
  })

  it('logs in successfully with correct email', async () => {
    // Mock successful login
    (window.prompt as any).mockReturnValue('marjourieraleman@gmail.com')

    render(<HomePage />)

    const adminButton = screen.getByTitle('Admin')
    fireEvent.click(adminButton)

    expect(window.prompt).toHaveBeenCalled()

    // Wait for "Panel Admin" button to appear
    await waitFor(() => {
        expect(screen.getByText('Panel Admin')).toBeTruthy()
    })

    // The original admin button should be gone
    expect(screen.queryByTitle('Admin')).toBeNull()
  })

  it('shows alert on incorrect email', () => {
    // Mock failed login
    (window.prompt as any).mockReturnValue('wrong@email.com')

    render(<HomePage />)

    const adminButton = screen.getByTitle('Admin')
    fireEvent.click(adminButton)

    expect(window.prompt).toHaveBeenCalled()
    expect(window.alert).toHaveBeenCalledWith('Acceso denegado')

    // Should NOT show "Panel Admin"
    expect(screen.queryByText('Panel Admin')).toBeNull()
  })

  it('does nothing when prompt is cancelled (returns null)', () => {
    // Mock cancellation
    (window.prompt as any).mockReturnValue(null)

    render(<HomePage />)

    const adminButton = screen.getByTitle('Admin')
    fireEvent.click(adminButton)

    expect(window.prompt).toHaveBeenCalled()
    expect(window.alert).not.toHaveBeenCalled()
    expect(screen.queryByText('Panel Admin')).toBeNull()
  })
})

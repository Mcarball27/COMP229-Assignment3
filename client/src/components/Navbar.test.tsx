
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

// Simulate a user who is not signed in.
vi.mock('../api/authStorage', () => ({
  getCurrentUser: vi.fn(() => null),
  signout: vi.fn(),
}));

afterEach(() => {
  cleanup();
});

function renderNavbar() {
  return render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );
}

describe('Navbar Component', () => {
  it('displays the portfolio name', () => {
    renderNavbar();

    expect(
      screen.getByText('Martina Carballo Diaz')
    ).toBeTruthy();
  });

  it('displays the main navigation links', () => {
    renderNavbar();

    expect(screen.getByRole('link', { name: 'Home' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Projects' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Education' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Contact Me' })).toBeTruthy();
  });

  it('displays Sign In and Sign Up for visitors', () => {
    renderNavbar();

    expect(screen.getByRole('link', { name: 'Sign In' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Sign Up' })).toBeTruthy();
  });

  it('opens the mobile navigation menu', () => {
    renderNavbar();

    const menuButton = screen.getByRole('button', {
      name: 'Toggle navigation menu',
    });

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(menuButton);

    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
  });
});

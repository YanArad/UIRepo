import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DarkModeToggle from '../DarkModeToggle';
import { ThemeProvider } from '../../../context/ThemeContext';

const renderWithTheme = (ui) =>
  render(<ThemeProvider>{ui}</ThemeProvider>);

describe('DarkModeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.removeAttribute('data-theme');
  });

  test('renders the toggle checkbox', () => {
    renderWithTheme(<DarkModeToggle />);
    expect(
      screen.getByRole('checkbox', { name: /toggle dark mode/i })
    ).toBeInTheDocument();
  });

  test('is unchecked (light mode) by default', () => {
    renderWithTheme(<DarkModeToggle />);
    expect(
      screen.getByRole('checkbox', { name: /toggle dark mode/i })
    ).not.toBeChecked();
  });

  test('becomes checked when clicked (dark mode)', () => {
    renderWithTheme(<DarkModeToggle />);
    const toggle = screen.getByRole('checkbox', { name: /toggle dark mode/i });
    fireEvent.click(toggle);
    expect(toggle).toBeChecked();
  });

  test('unchecks when clicked again (back to light mode)', () => {
    renderWithTheme(<DarkModeToggle />);
    const toggle = screen.getByRole('checkbox', { name: /toggle dark mode/i });
    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(toggle).not.toBeChecked();
  });

  test('persists dark mode to localStorage on toggle', () => {
    renderWithTheme(<DarkModeToggle />);
    const toggle = screen.getByRole('checkbox', { name: /toggle dark mode/i });
    fireEvent.click(toggle);
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  test('persists light mode to localStorage on toggle back', () => {
    renderWithTheme(<DarkModeToggle />);
    const toggle = screen.getByRole('checkbox', { name: /toggle dark mode/i });
    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(localStorage.getItem('theme')).toBe('light');
  });

  test('displays sun icon in light mode', () => {
    renderWithTheme(<DarkModeToggle />);
    // Sun emoji unicode
    expect(screen.getByText('\u2600\uFE0F')).toBeInTheDocument();
  });

  test('displays moon icon in dark mode', () => {
    renderWithTheme(<DarkModeToggle />);
    const toggle = screen.getByRole('checkbox', { name: /toggle dark mode/i });
    fireEvent.click(toggle);
    // Moon emoji unicode
    expect(screen.getByText('\uD83C\uDF19')).toBeInTheDocument();
  });

  test('has accessible aria-label on the input', () => {
    renderWithTheme(<DarkModeToggle />);
    expect(screen.getByLabelText(/toggle dark mode/i)).toBeInTheDocument();
  });

  test('wrapper has tooltip title attribute', () => {
    const { container } = renderWithTheme(<DarkModeToggle />);
    expect(container.firstChild).toHaveAttribute('title', 'Toggle Dark Mode');
  });

  test('restores dark mode on mount from localStorage', () => {
    localStorage.setItem('theme', 'dark');
    renderWithTheme(<DarkModeToggle />);
    expect(
      screen.getByRole('checkbox', { name: /toggle dark mode/i })
    ).toBeChecked();
  });
});

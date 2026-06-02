import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ThemeProvider, useTheme } from '../ThemeContext';

const TestComponent = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="mode">{isDarkMode ? 'dark' : 'light'}</span>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
};

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.removeAttribute('data-theme');
  });

  test('defaults to light mode when no localStorage value', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    expect(screen.getByTestId('mode')).toHaveTextContent('light');
  });

  test('toggles to dark mode on toggleTheme call', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    act(() => screen.getByRole('button').click());
    expect(screen.getByTestId('mode')).toHaveTextContent('dark');
  });

  test('toggles back to light mode on second call', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    act(() => screen.getByRole('button').click());
    act(() => screen.getByRole('button').click());
    expect(screen.getByTestId('mode')).toHaveTextContent('light');
  });

  test('restores dark mode from localStorage on mount', () => {
    localStorage.setItem('theme', 'dark');
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    expect(screen.getByTestId('mode')).toHaveTextContent('dark');
  });

  test('saves dark preference to localStorage after toggle', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    act(() => screen.getByRole('button').click());
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  test('saves light preference to localStorage after toggle back', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    act(() => screen.getByRole('button').click());
    act(() => screen.getByRole('button').click());
    expect(localStorage.getItem('theme')).toBe('light');
  });

  test('sets data-theme="dark" on document body when dark', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    act(() => screen.getByRole('button').click());
    expect(document.body.getAttribute('data-theme')).toBe('dark');
  });

  test('sets data-theme="light" on document body when light', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    expect(document.body.getAttribute('data-theme')).toBe('light');
  });

  test('throws error when useTheme is used outside ThemeProvider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<TestComponent />)).toThrow(
      'useTheme must be used within a ThemeProvider'
    );
    spy.mockRestore();
  });
});

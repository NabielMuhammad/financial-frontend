import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from './Hero';

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('Hero Component', () => {
  it('renders the main heading correctly', () => {
    render(<Hero />);
    const headingElement = screen.getByText(/Belajar Investasi/i);
    expect(headingElement).toBeInTheDocument();
  });

  it('renders call to action buttons', () => {
    render(<Hero />);
    const buttonElement = screen.getByText(/Mulai Gratis/i);
    expect(buttonElement).toBeInTheDocument();
  });
});

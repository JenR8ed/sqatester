import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from 'vitest';
import App from '../src/App';

describe('portfolio page', () => {
  it('renders the portfolio identity and focus areas', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Jennifer McKinley', level: 1 })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Engineering focus' })).toBeInTheDocument();
    expect(screen.getByText('Quality engineering')).toBeInTheDocument();
    expect(screen.getByText('DevOps and CI/CD')).toBeInTheDocument();
  });

  it('describes the flagship implementation and planned migration separately', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'AI-List-Assist' })).toBeInTheDocument();
    expect(
      screen.getByText(/checked-in implementation uses Flask, Jinja, and SQLite/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/architecture is planned, not complete/i)
    ).toBeInTheDocument();
  });

  it('keeps only the approved public profile links and omits unsupported claims', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/JenR8ed'
    );
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/jenr8ed-ai'
    );
    expect(screen.getByRole('link', { name: 'Portfolio' })).toHaveAttribute(
      'href',
      'https://jenr8edai.com/'
    );
    expect(screen.queryByRole('link', { name: /email/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/10\+ years|99\.9%|one-click/i)).not.toBeInTheDocument();
    expect(screen.queryByTitle('Certifications')).not.toBeInTheDocument();
  });
});

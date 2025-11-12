import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge', () => {
  it('should render Uploaded status with correct styling', () => {
    render(<Badge status="Uploaded" />);
    
    const badge = screen.getByText('Uploaded');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('bg-blue-100', 'text-blue-800');
  });

  it('should render Pending status with spinner', () => {
    render(<Badge status="Pending" />);
    
    const badge = screen.getByText('Pending');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('bg-yellow-100', 'text-yellow-800');
    
    // Check for spinner
    const spinner = screen.getByLabelText('Loading');
    expect(spinner).toBeInTheDocument();
  });

  it('should render Signed status with checkmark icon', () => {
    const { container } = render(<Badge status="Signed" />);
    
    const badge = screen.getByText('Signed');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('bg-green-100', 'text-green-800');
    
    // Check for SVG icon
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should render Declined status with X icon', () => {
    const { container } = render(<Badge status="Declined" />);
    
    const badge = screen.getByText('Declined');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('bg-red-100', 'text-red-800');
    
    // Check for SVG icon
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    render(<Badge status="Pending" />);
    
    const badge = screen.getByText('Pending');
    expect(badge.tagName).toBe('SPAN');
    expect(badge).toHaveClass('inline-flex', 'items-center');
  });
});


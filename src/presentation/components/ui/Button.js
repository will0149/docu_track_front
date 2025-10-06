import React from 'react';
import { Button as BootstrapButton, Spinner } from 'react-bootstrap';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  loading = false,
  onClick,
  type = 'button',
  className = '',
  ...props 
}) => {
  const bootstrapVariant = {
    primary: 'primary',
    secondary: 'secondary',
    outline: 'outline-primary',
    danger: 'danger',
  }[variant] || 'primary';
  
  const bootstrapSize = {
    small: 'sm',
    medium: 'md',
    large: 'lg',
  }[size] || 'md';
  
  return (
    <BootstrapButton
      type={type}
      variant={bootstrapVariant}
      size={bootstrapSize === 'md' ? undefined : bootstrapSize}
      disabled={disabled || loading}
      onClick={onClick}
      className={className}
      {...props}
    >
      {loading && (
        <>
          <Spinner
            as="span"
            animation="border"
            size="sm"
            role="status"
            aria-hidden="true"
            className="me-2"
          />
        </>
      )}
      {children}
    </BootstrapButton>
  );
};
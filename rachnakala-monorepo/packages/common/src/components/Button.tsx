import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, ...rest }) => {
  const base = 'px-4 py-2 rounded focus:outline-none';
  const styles = {
    primary: 'bg-primary text-white',
    secondary: 'bg-secondary text-white',
    ghost: 'bg-transparent'
  } as const;
  return (
    <button className={`${base} ${styles[variant] || ''}`} {...rest}>
      {children}
    </button>
  );
};

export default Button;

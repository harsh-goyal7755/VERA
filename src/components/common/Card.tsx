import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  clickable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glow = false,
  clickable = false,
  ...props
}) => {
  return (
    <div
      className={`rounded-2xl transition-all duration-300 ${
        glow ? 'glass-panel-glow' : 'glass-panel'
      } ${
        clickable
          ? 'cursor-pointer hover:border-[#A855F7]/60 hover:bg-[#1B1E38]/80 hover:scale-[1.01] hover:shadow-glow-md'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

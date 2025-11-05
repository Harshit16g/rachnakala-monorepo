import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, ...rest }) => {
  return (
    <div className={`bg-white shadow-sm rounded p-4 ${rest.className ?? ''}`} {...rest}>
      {title && <h3 className="text-lg font-medium mb-2">{title}</h3>}
      <div>{children}</div>
    </div>
  );
};

export default Card;

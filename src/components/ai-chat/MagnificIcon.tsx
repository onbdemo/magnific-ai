import React from 'react';

interface MagnificIconProps {
  className?: string;
}

export const MagnificIcon: React.FC<MagnificIconProps> = ({ className }) => (
  <div className="relative" style={{ transform: 'translateY(-10%)' }}>
    <img
      src="/lovable-uploads/556278f4-55ec-4741-a12d-d996da94b6be.png"
      alt="Magnific Logo"
      className={className || "w-14 h-14"}
    />
  </div>
);

import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for compatibility with existing call sites; no longer animates. */
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}

/**
 * Plain wrapper. Content used to fade and slide in on scroll, which left
 * blank gaps on fast scrolls and read as template motion, so it now renders
 * straight away.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

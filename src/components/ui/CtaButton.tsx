'use client';

import Link from 'next/link';
import { Button } from '@heroui/react';

/**
 * Link-styled HeroUI button.
 * HeroUI's `as={Link}` cannot be used from Server Components - a component
 * (function) may not be passed as a prop across the RSC boundary. This client
 * wrapper owns the Link import, so pages stay Server Components.
 */
export default function CtaButton({
  href,
  children,
  color = 'primary',
  variant = 'solid',
  size = 'lg',
  radius = 'full',
  className,
  endContent,
}: {
  href: string;
  children: React.ReactNode;
  color?:
    'primary' | 'default' | 'secondary' | 'success' | 'warning' | 'danger';
  variant?:
    'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  className?: string;
  endContent?: React.ReactNode;
}) {
  return (
    <Button
      as={Link}
      href={href}
      color={color}
      variant={variant}
      size={size}
      radius={radius}
      className={className}
      endContent={endContent}>
      {children}
    </Button>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@heroui/react';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/for-clinics', label: 'For Clinics' },
  { href: '/about', label: 'About' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Voqare - home"
          onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition ${
                pathname === l.href
                  ? 'bg-teal-soft text-teal-deep'
                  : 'text-muted hover:bg-sage-soft hover:text-ink'
              }`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            as={Link}
            href="/for-clinics#demo"
            color="primary"
            radius="full"
            className="font-semibold">
            Book a demo
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-sage-soft md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-cream px-4 pb-6 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === l.href ? 'page' : undefined}
                className={`rounded-xl px-4 py-3 text-base font-medium ${
                  pathname === l.href
                    ? 'bg-teal-soft text-teal-deep'
                    : 'text-ink hover:bg-sage-soft'
                }`}>
                {l.label}
              </Link>
            ))}
            <Button
              as={Link}
              href="/for-clinics#demo"
              color="primary"
              radius="full"
              className="mt-3 font-semibold"
              onClick={() => setOpen(false)}>
              Book a demo
            </Button>
          </nav>
          <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
            <Logo size="sm" />
            <p className="text-sm text-muted">
              Calm clinic management software.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}

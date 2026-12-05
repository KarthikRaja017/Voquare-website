import Link from 'next/link';
import Logo from '@/components/ui/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-teal-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white p-1.5">
              <Logo />
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/75">
              Calm clinic management software - patients, appointments, medical
              records, billing, staff and permissions, in one place.
            </p>
            <p className="mt-4 text-sm text-white/60">
              Contact:{' '}
              <a
                href="mailto:contact@voquare.com"
                className="text-white underline underline-offset-2">
                contact@voquare.com
              </a>
              <span className="text-white/45"> (placeholder)</span>
            </p>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white/60">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <Link href="/" className="text-white/85 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/for-clinics"
                  className="text-white/85 hover:text-white">
                  For Clinics
                </Link>
              </li>
              <li>
                <Link
                  href="/for-clinics#demo"
                  className="text-white/85 hover:text-white">
                  Book a demo
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/85 hover:text-white">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white/60">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <Link href="/about" className="text-white/85 hover:text-white">
                  About Voquare
                </Link>
              </li>
              <li>
                <Link
                  href="/about#principles"
                  className="text-white/85 hover:text-white">
                  Our principles
                </Link>
              </li>
              <li>
                <Link
                  href="/about#roadmap"
                  className="text-white/85 hover:text-white">
                  Roadmap
                </Link>
              </li>
              <li>
                <Link
                  href="/about#contact"
                  className="text-white/85 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white/60">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <Link href="/about" className="text-white/85 hover:text-white">
                  Privacy - coming soon
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/85 hover:text-white">
                  Terms - coming soon
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Voquare is in pre-launch. Privacy and terms documents will be
              published before launch.
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Voquare. All rights reserved.</p>
          <p>Built for real clinic workflows in India.</p>
        </div>
      </div>
    </footer>
  );
}

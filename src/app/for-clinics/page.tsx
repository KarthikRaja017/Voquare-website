import type { Metadata } from 'next';
import Image from 'next/image';
import { Card, CardBody } from '@/components/ui/heroui';
import CtaButton from '@/components/ui/CtaButton';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CloudOff,
  FileText,
  IndianRupee,
  Monitor,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import DemoForm from '@/components/ui/DemoForm';
import Faq from '@/components/ui/Faq';
import Reveal from '@/components/ui/Reveal';
import { FAQS, FEATURES, INCLUDED, ROLES } from '@/lib/data';

export const metadata: Metadata = {
  title: 'For Clinics - Voquare',
  description:
    'Voquare for clinic owners and admins: the full feature tour - patients, appointments, medical records, billing, staff and permissions - plus simple per-clinic pricing and a demo.',
};

const FEATURE_ICONS = {
  users: Users,
  calendar: CalendarDays,
  notes: FileText,
  billing: IndianRupee,
  shield: ShieldCheck,
  portal: Smartphone,
} as const;

const TOUR_IMAGES: Record<string, string> = {
  Patients: '/images/records.jpg',
  Appointments: '/images/doctor-tablet.jpg',
  'Medical records': '/images/stethoscope.jpg',
  Billing: '/images/reception.jpg',
  'Staff & permissions': '/images/nurse.jpg',
  'Patient portal': '/images/care.jpg',
};

const CALLOUTS = [
  {
    icon: Monitor,
    title: 'Desktop app, same website',
    text: 'Prefer an app on the reception computer? The Voquare desktop app opens the same website - same login, same data, no second system to learn.',
  },
  {
    icon: CloudOff,
    title: 'Nightly backups, kept 14 days',
    text: 'Backups run every night and are kept for 14 days. A network / offline banner keeps staff informed about the connection state at all times.',
  },
  {
    icon: ShieldCheck,
    title: 'Audit log on everything',
    text: 'Who did what, and when - recorded for appointments, notes, billing and permission changes. Approval records back every sensitive action.',
  },
];

export default function ForClinicsPage() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              For clinic owners &amp; admins
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.08] sm:text-5xl">
              Run the whole clinic from one calm screen.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Voquare replaces the register, the diary, the billing book and the
              scattered spreadsheets with one system your staff can actually
              keep up with - from the front desk to the doctor&apos;s room to
              billing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton
                href="#demo"
                className="font-semibold"
                endContent={<ArrowRight className="h-5 w-5" aria-hidden />}>
                Request a demo
              </CtaButton>
              <CtaButton
                href="#tour"
                variant="bordered"
                className="border-teal/40 bg-white font-semibold text-teal-deep">
                See the feature tour
              </CtaButton>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(14,95,91,0.18)]">
              <Image
                src="/images/ward.jpg"
                alt="A bright, calm clinic ward"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature tour */}
      <section
        id="tour"
        className="scroll-mt-24 bg-teal-pale/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              The full feature tour
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">
              Every part of the clinic day, covered.
            </h2>
          </Reveal>
          <div className="mt-10 space-y-10">
            {FEATURES.map((f, i) => {
              const Icon = FEATURE_ICONS[f.icon];
              const flip = i % 2 === 1;
              return (
                <Reveal key={f.title} delay={0.05}>
                  <Card
                    className="overflow-hidden border border-line bg-white shadow-none"
                    radius="lg">
                    <div className="grid md:grid-cols-2">
                      <div
                        className={`relative min-h-[220px] ${flip ? 'md:order-2' : ''}`}>
                        <Image
                          src={TOUR_IMAGES[f.title]}
                          alt={`${f.title} in a clinic`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                      <CardBody className="p-7 sm:p-9">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-soft text-teal-deep">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <h3 className="mt-4 text-2xl">{f.title}</h3>
                        <p className="mt-3 leading-relaxed text-muted">
                          {f.text}
                        </p>
                      </CardBody>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-teal">
            Roles &amp; permissions
          </p>
          <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">
            Everyone sees what they need. Nothing they don&apos;t.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Ten roles, from Owner to Patient. Set permissions per role and per
            person, with approval records for sensitive actions - and an audit
            log that shows who did what, and when.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {ROLES.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl border border-line bg-white px-5 py-5">
              <p className="font-display text-lg font-semibold leading-snug text-teal-deep">
                {r.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {r.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reliability callouts */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="max-w-2xl text-3xl sm:text-4xl">
              Built to be relied on.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CALLOUTS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <Card
                  className="h-full border border-line bg-cream shadow-none"
                  radius="lg">
                  <CardBody className="p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-soft text-teal-deep">
                      <c.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-xl">{c.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">
                      {c.text}
                    </p>
                  </CardBody>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              Pricing
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl">
              Simple per-clinic pricing - talk to us.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              No per-order commission, no hidden per-patient fee. One price per
              clinic, worked out with you based on the size of your team.
              Request a demo and we will give you an exact figure for your
              clinic.
            </p>
            <div className="mt-8 overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(14,95,91,0.14)]">
              <Image
                src="/images/corridor.jpg"
                alt="A calm clinic corridor"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Card
              className="border border-line bg-white shadow-none"
              radius="lg">
              <CardBody className="p-7 sm:p-9">
                <h3 className="text-2xl">What&apos;s included</h3>
                <ul className="mt-6 space-y-3.5">
                  {INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                        aria-hidden
                      />{' '}
                      {item}
                    </li>
                  ))}
                </ul>
                <CtaButton
                  href="#demo"
                  className="mt-8 font-semibold"
                  endContent={<ArrowRight className="h-5 w-5" aria-hidden />}>
                  Talk to us about pricing
                </CtaButton>
              </CardBody>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Demo form */}
      <section
        id="demo"
        className="scroll-mt-24 bg-teal-pale/60 py-16 lg:py-24">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Book a demo.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Tell us about your clinic and we will walk you through Voquare
              with your own workflows in mind - the front desk, the
              doctor&apos;s room, billing and the patient portal.
            </p>
            <p className="mt-6 text-sm text-muted">
              Prefer email? Write to{' '}
              <a
                href="mailto:contact@voquare.com"
                className="font-semibold text-teal-deep underline underline-offset-2">
                contact@voquare.com
              </a>{' '}
              <span className="text-muted/70">(placeholder address)</span>.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Card
              className="border border-line bg-white shadow-[0_16px_40px_rgba(14,95,91,0.10)]"
              radius="lg">
              <CardBody className="p-6 sm:p-8">
                <DemoForm />
              </CardBody>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="text-center text-3xl sm:text-4xl">
            Questions, answered.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10">
            <Faq items={FAQS} />
          </div>
        </Reveal>
      </section>
    </>
  );
}

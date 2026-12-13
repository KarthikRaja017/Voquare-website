import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardBody } from '@/components/ui/heroui';
import CtaButton from '@/components/ui/CtaButton';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  IndianRupee,
  Lock,
  Monitor,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Users,
} from 'lucide-react';
import DashboardPreview from '@/components/sections/DashboardPreview';
import NotifyForm from '@/components/ui/NotifyForm';
import Faq from '@/components/ui/Faq';
import Reveal from '@/components/ui/Reveal';
import { FAQS, FEATURES, ROLES } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Voqare - Calm Health Care management software',
  description:
    'Voqare is web software for clinics in India: patients, appointments, medical records, billing, staff and permissions - in one calm, auditable place.',
};

const FEATURE_ICONS = {
  users: Users,
  calendar: CalendarDays,
  notes: FileText,
  billing: IndianRupee,
  shield: ShieldCheck,
  portal: Smartphone,
} as const;

const STEPS = [
  {
    n: '1',
    title: 'Set up your clinic',
    text: 'Add your clinic profile - name, address, logo and colours - then add staff, roles and working hours. Permissions are set per role and per person.',
  },
  {
    n: '2',
    title: 'Run the day from one dashboard',
    text: "Today's appointments, waiting patients, open notes and billing figures in one view. Book, check in, write signed notes, and bill - without switching systems.",
  },
  {
    n: '3',
    title: 'Stay in control, with proof',
    text: 'Every action lands in the activity feed and audit log. Nightly backups run automatically, kept for 14 days.',
  },
];

const WORKFLOW_POINTS = [
  'Duplicate patient warnings and safe merging - one record per patient',
  'Signed SOAP notes that lock, so the record stays trustworthy',
  'Lab results flagged when out of range, with ICD-10 coding',
  'Desk payments by Cash, UPI, Card or Cheque - plus Razorpay payment links',
];

const PILLARS = [
  { icon: Users, title: 'Patients & records', href: '#feature-users' },
  {
    icon: CalendarDays,
    title: 'Appointments & reminders',
    href: '#feature-calendar',
  },
  {
    icon: FileText,
    title: 'SOAP notes & prescriptions',
    href: '#feature-notes',
  },
  { icon: IndianRupee, title: 'Billing & Razorpay', href: '#feature-billing' },
  { icon: ShieldCheck, title: 'Roles & audit log', href: '#feature-shield' },
  { icon: Smartphone, title: 'Patient portal', href: '#feature-portal' },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream via-cream to-teal-pale/65">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-teal-soft/80 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/4 h-[340px] w-[340px] rounded-full bg-sage-soft/75 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1fr_1.12fr] lg:gap-10 lg:px-8 lg:pb-20 lg:pt-14">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-teal-soft/90 px-3.5 py-1.5 text-[13px] font-medium text-teal-deep">
              <span className="h-2 w-2 rounded-full bg-teal" aria-hidden />
              Pre-launch · Built for clinics in India
            </div>
            <h1 className="mt-5 text-[42px] font-semibold leading-[1.04] tracking-tight sm:text-[54px] lg:text-[60px]">
              The <span className="text-teal-deep">calm way</span> to run your
              clinic.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Voqare brings patients, appointments, medical records, billing,
              staff and permissions into one quiet, reliable system - so your
              team can focus on care, not paperwork.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <CtaButton
                href="/for-clinics#demo"
                className="font-semibold shadow-[0_12px_28px_rgba(15,118,110,0.22)]"
                endContent={<ArrowRight className="h-5 w-5" aria-hidden />}>
                Book a demo
              </CtaButton>
              <CtaButton
                href="#launch"
                variant="bordered"
                className="border-teal/35 bg-white/90 font-semibold text-teal-deep hover:bg-teal-pale">
                Join the launch list
              </CtaButton>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[13px] text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3 py-1.5">
                <Lock className="h-3.5 w-3.5 text-teal" aria-hidden /> Strong
                passwords &amp; lockout
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-teal" aria-hidden />{' '}
                Full audit log
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3 py-1.5">
                <Monitor className="h-3.5 w-3.5 text-teal" aria-hidden /> Web +
                desktop app
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mx-auto w-full max-w-[640px] lg:max-w-none">
              <Image
                src="/Futuristic Healthcare App Dashboard Cluster.png"
                alt="3D medical clipboard, calendar, stethoscope, and health record illustration"
                width={1536}
                height={1024}
                className="block h-auto w-full select-none drop-shadow-[0_18px_36px_rgba(14,95,91,0.12)]"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust strip */}
      <section
        aria-label="Core capabilities"
        className="border-y border-line bg-white/90 py-4">
        <div className="marquee-wrap marquee-mask mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="marquee-track py-1">
            {[0, 1, 2, 3].map((copy) => {
              const isClone = copy > 0;
              return (
                <div
                  key={copy}
                  aria-hidden={isClone || undefined}
                  className={`flex shrink-0 items-center gap-3 pr-3 ${
                    isClone ? 'marquee-clone' : ''
                  }`}>
                  {PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <Link
                        key={`${copy}-${pillar.title}`}
                        href={pillar.href}
                        tabIndex={isClone ? -1 : undefined}
                        className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-cream/90 px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-[0_1px_2px_rgba(28,43,40,0.03)] transition-[transform,border-color,background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-teal/40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-teal-soft/85 [@media(hover:hover)_and_(pointer:fine)]:hover:text-teal-deep [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_6px_16px_rgba(14,95,91,0.08)] active:scale-[0.97]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-soft/90 text-teal transition-colors duration-200 group-hover:bg-white group-hover:text-teal-deep">
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        </span>
                        <span>{pillar.title}</span>
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dashboard preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-teal">
            One dashboard
          </p>
          <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">
            Your whole clinic day, at a glance.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Today&apos;s appointments, waiting patients, open and unsigned
            notes, billing figures and quick actions - with an activity feed and
            audit log underneath. This is an illustrative preview of the Voqare
            dashboard.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10">
            <DashboardPreview />
          </div>
        </Reveal>
      </section>

      {/* Feature highlights */}
      <section
        id="features"
        className="scroll-mt-20 bg-teal-pale/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              What Voqare handles
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">
              Everything the clinic day touches.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => {
              const Icon = FEATURE_ICONS[f.icon];
              return (
                <Reveal
                  key={f.title}
                  id={`feature-${f.icon}`}
                  delay={i * 0.05}
                  className="h-full scroll-mt-28 rounded-2xl target:ring-2 target:ring-teal/35 target:ring-offset-2">
                  <Card
                    className="h-full border border-line bg-white shadow-none"
                    radius="lg">
                    <CardBody className="p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-soft text-teal-deep">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="mt-4 text-xl">{f.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">
                        {f.text}
                      </p>
                    </CardBody>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(14,95,91,0.14)]">
              <Image
                src="/images/consult.jpg"
                alt="A doctor consulting with a patient"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-wider text-teal">
                How it works
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl">
                From first login to a calmer clinic day.
              </h2>
            </Reveal>
            <div className="mt-8 space-y-7">
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.08}>
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal font-display text-lg font-semibold text-white">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="text-xl">{s.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              Built for every role
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">
              One system, ten different working days.
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              Each person in the clinic sees what they need - and nothing they
              shouldn&apos;t. Permissions are set per role and per person, with
              approval records where it matters.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROLES.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.04}>
                <div className="h-full rounded-2xl border border-line bg-cream px-5 py-5">
                  <p className="flex items-center gap-2 font-display text-lg font-semibold text-teal-deep">
                    <Stethoscope className="h-5 w-5 text-teal" aria-hidden />{' '}
                    {r.name}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {r.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Built for real clinic workflows */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              Built for real clinic workflows
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl">
              Designed around the way clinics actually work.
            </h2>
            <ul className="mt-6 space-y-3.5">
              {WORKFLOW_POINTS.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                    aria-hidden
                  />{' '}
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">
              No invented stories, no borrowed praise. Voqare is shaped by the
              daily work of small and mid-sized clinics - registration queues,
              repeat visits, lab follow-ups, billing at the desk - and judged on
              whether that work gets quieter.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src="/images/reception.jpg"
                  alt="Front desk of a clinic"
                  width={800}
                  height={1000}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-3xl">
                <Image
                  src="/images/lab.jpg"
                  alt="Laboratory work in a clinic"
                  width={800}
                  height={1000}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-teal-pale/60 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center text-3xl sm:text-4xl">
              Questions, answered.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted">
              The things clinic owners ask us first. Anything else - write to us
              and we will answer plainly.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Faq items={FAQS} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Launch signup CTA */}
      <section
        id="launch"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="overflow-hidden rounded-[28px] bg-teal-deep px-6 py-12 text-white sm:px-12">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl text-white sm:text-4xl">
                  Be first in line when Voqare launches.
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-white/80">
                  Join the launch list for early access and onboarding updates.
                  One email when we launch, plus early-access news. No spam, no
                  sharing your email.
                </p>
                <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
                  <ClipboardList className="h-4 w-4" aria-hidden /> Or{' '}
                  <Link
                    href="/for-clinics#demo"
                    className="font-semibold text-white underline underline-offset-2">
                    book a demo
                  </Link>{' '}
                  and see the product with your own clinic in mind.
                </p>
              </div>
              <NotifyForm source="homepage" id="launch-email" dark />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

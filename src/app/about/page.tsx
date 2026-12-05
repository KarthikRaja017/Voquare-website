import type { Metadata } from 'next';
import Image from 'next/image';
import { Card, CardBody } from '@/components/ui/heroui';
import CtaButton from '@/components/ui/CtaButton';
import {
  ArrowRight,
  Eye,
  HeartHandshake,
  Leaf,
  ShieldCheck,
} from 'lucide-react';
import NotifyForm from '@/components/ui/NotifyForm';
import Reveal from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'About - Voquare',
  description:
    'What Voquare is, who it is for, and the principles behind it: calm software, auditability and patient safety - for small and mid-sized clinics in India.',
};

const PRINCIPLES = [
  {
    icon: Leaf,
    title: 'Calm software',
    text: 'A clinic day is busy enough. Voquare stays quiet: one dashboard, clear labels, no clutter, no shouting for attention. Staff should feel steadier after opening it, not more rushed.',
  },
  {
    icon: Eye,
    title: 'Auditability',
    text: 'If something changed, someone should be able to see who changed it and when. Activity feeds, audit logs and approval records are not extras - they are how a clinic trusts its own records.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient safety',
    text: 'Allergy flags, duplicate warnings, signed notes that lock, out-of-range lab flags - small checks that stop small mistakes from becoming big ones.',
  },
  {
    icon: ShieldCheck,
    title: 'Your clinic, your data',
    text: "Your clinic's name, logo and colours across the product. Nightly backups kept 14 days. Permissions that keep each person's view to what their role needs.",
  },
];

const ROADMAP = [
  {
    title: 'Now - pre-launch',
    text: 'Core clinic workflows: patients, appointments, medical records, billing, staff and permissions, with the desktop app and nightly backups.',
  },
  {
    title: 'Next - patient portal',
    text: 'Patients see their own appointments, bills, prescriptions and lab results - only where the clinic allows it.',
  },
  {
    title: 'Next - online payments',
    text: 'Payment links via Razorpay, alongside desk payments by Cash, UPI, Card and Cheque.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              About Voquare
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.08] sm:text-5xl">
              Software that lets clinics be clinics.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Voquare is web software for clinics. Staff open the clinic&apos;s
              web address in a browser and log in - and everything the clinic
              day needs is there: patients, appointments, medical records,
              billing, staff and permissions.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(14,95,91,0.18)]">
              <Image
                src="/images/doctor-tablet.jpg"
                alt="A doctor reviewing records on a tablet"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl">Who Voquare is for.</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Small and mid-sized clinics in India first - family clinics,
                multi-doctor practices, speciality clinics and the teams around
                them. Clinics where the front desk, the doctor and billing are
                often three different people sharing one busy day, and where a
                missed note or a lost bill is a real problem.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Voquare is built for that day: registration at the desk, a
                calendar the whole team can read, notes the doctor signs and
                trusts, and billing that reconciles at the end of it.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(14,95,91,0.14)]">
                <Image
                  src="/images/nurse.jpg"
                  alt="A nurse at work in a clinic"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section
        id="principles"
        className="scroll-mt-24 bg-teal-pale/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              Our principles
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">
              Three things we refuse to compromise on.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <Card
                  className="h-full border border-line bg-white shadow-none"
                  radius="lg">
                  <CardBody className="p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-soft text-teal-deep">
                      <p.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-xl">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">
                      {p.text}
                    </p>
                  </CardBody>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section
        id="roadmap"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-teal">
            Where Voquare is going
          </p>
          <h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">
            A short roadmap, stated plainly.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ROADMAP.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-white px-6 py-6">
                <p className="font-display text-lg font-semibold text-teal-deep">
                  {r.title}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {r.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact + signup */}
      <section
        id="contact"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <Reveal>
          <div className="grid gap-10 overflow-hidden rounded-[28px] bg-teal-deep px-6 py-12 text-white sm:px-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl text-white sm:text-4xl">Talk to us.</h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/80">
                Questions about Voquare, a demo for your clinic, or early access
                - write to us and we will reply.
              </p>
              <p className="mt-6 text-lg">
                <a
                  href="mailto:contact@voquare.com"
                  className="font-semibold text-white underline underline-offset-4">
                  contact@voquare.com
                </a>
                <span className="ml-2 text-sm text-white/60">
                  (placeholder address)
                </span>
              </p>
              <CtaButton
                href="/for-clinics#demo"
                variant="bordered"
                className="mt-8 border-white/40 font-semibold text-white"
                endContent={<ArrowRight className="h-5 w-5" aria-hidden />}>
                Book a demo
              </CtaButton>
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-white">
                Join the launch list
              </p>
              <p className="mt-2 text-sm text-white/75">
                One email when we launch, plus early-access updates.
              </p>
              <div className="mt-5">
                <NotifyForm source="about" id="about-email" dark />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

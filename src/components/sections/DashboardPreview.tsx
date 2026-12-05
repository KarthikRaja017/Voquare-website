'use client';

import { Card, CardBody, CardHeader, Chip, Tab, Tabs } from '@heroui/react';
import {
  Activity,
  Bell,
  CalendarDays,
  FileText,
  IndianRupee,
  Users,
} from 'lucide-react';

const STATS = [
  {
    icon: CalendarDays,
    label: "Today's appointments",
    value: '42',
    tone: 'bg-teal-soft text-teal-deep',
  },
  {
    icon: Users,
    label: 'Waiting now',
    value: '6',
    tone: 'bg-gold-soft text-ink',
  },
  {
    icon: FileText,
    label: 'Open / unsigned notes',
    value: '3',
    tone: 'bg-sage-soft text-ink',
  },
  {
    icon: IndianRupee,
    label: 'Billed today',
    value: '₹18,450',
    tone: 'bg-teal-soft text-teal-deep',
  },
];

const APPOINTMENTS = [
  {
    time: '09:00',
    patient: 'Meera Krishnan',
    doctor: 'Dr. Ananya Rao',
    type: 'Consultation',
    status: 'Checked in',
    chip: 'success',
  },
  {
    time: '09:20',
    patient: 'Arjun Nair',
    doctor: 'Dr. Ananya Rao',
    type: 'Follow-up',
    status: 'Waiting',
    chip: 'warning',
  },
  {
    time: '09:40',
    patient: 'Lakshmi Iyer',
    doctor: 'Dr. Vikram Menon',
    type: 'Consultation',
    status: 'Booked',
    chip: 'default',
  },
  {
    time: '10:00',
    patient: 'Suresh Kumar',
    doctor: 'Dr. Vikram Menon',
    type: 'Lab review',
    status: 'Booked',
    chip: 'default',
  },
  {
    time: '10:20',
    patient: 'Divya Sharma',
    doctor: 'Dr. Ananya Rao',
    type: 'Vaccination',
    status: 'No-show',
    chip: 'danger',
  },
] as const;

const FEED = [
  'Dr. Rao signed the SOAP note for Meera Krishnan.',
  'Lab result received for Arjun Nair - 1 value out of range.',
  'Invoice #INV-2481 paid by UPI - ₹1,200.',
  'Front desk booked a repeat appointment for Lakshmi Iyer.',
];

/** Dashboard preview built from real UI components - an illustrative mockup, not a screenshot. */
export default function DashboardPreview() {
  return (
    <Card
      className="overflow-hidden border border-line bg-white shadow-[0_24px_60px_rgba(14,95,91,0.14)]"
      radius="lg">
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-teal-pale px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-white">
            <Activity className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="font-display text-lg font-semibold leading-tight text-ink">
              Good morning, Dr. Rao
            </p>
            <p className="text-xs text-muted">
              Rao Family Clinic · Today · 42 appointments
            </p>
          </div>
        </div>
        <Chip
          color="success"
          variant="flat"
          size="sm"
          startContent={<span className="h-2 w-2 rounded-full bg-teal" />}>
          Online
        </Chip>
      </CardHeader>
      <CardBody className="p-5">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-line bg-cream px-4 py-3">
              <s.icon className="h-5 w-5 text-teal" aria-hidden />
              <p className="mt-2 font-display text-2xl font-semibold leading-none text-ink">
                {s.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <Tabs
          aria-label="Dashboard preview"
          color="primary"
          variant="underlined"
          className="mt-5">
          <Tab key="today" title="Today's appointments">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                    <th className="py-2 pr-3 font-medium">Time</th>
                    <th className="py-2 pr-3 font-medium">Patient</th>
                    <th className="py-2 pr-3 font-medium">Doctor</th>
                    <th className="py-2 pr-3 font-medium">Type</th>
                    <th className="py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {APPOINTMENTS.map((a) => (
                    <tr
                      key={a.time + a.patient}
                      className="border-b border-line/70 last:border-0">
                      <td className="py-2.5 pr-3 font-semibold text-ink">
                        {a.time}
                      </td>
                      <td className="py-2.5 pr-3 text-ink">{a.patient}</td>
                      <td className="py-2.5 pr-3 text-muted">{a.doctor}</td>
                      <td className="py-2.5 pr-3 text-muted">{a.type}</td>
                      <td className="py-2.5">
                        <Chip
                          size="sm"
                          variant="flat"
                          color={
                            a.chip as
                              'success' | 'warning' | 'default' | 'danger'
                          }>
                          {a.status}
                        </Chip>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Tab>
          <Tab key="activity" title="Activity & audit log">
            <ul className="space-y-3 py-1">
              {FEED.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-ink">
                  <Bell
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                    aria-hidden
                  />
                  {f}
                </li>
              ))}
              <li className="text-xs text-muted">
                Every action above is recorded in the audit log - who did what,
                and when.
              </li>
            </ul>
          </Tab>
        </Tabs>
      </CardBody>
    </Card>
  );
}

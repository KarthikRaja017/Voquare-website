'use client';

import { useState } from 'react';
import { Button, Input } from '@heroui/react';
import { Bell, CheckCircle2, Mail } from 'lucide-react';

type Props = {
  source: 'homepage' | 'for-clinics' | 'about';
  id?: string;
  dark?: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function NotifyForm({
  source,
  id = 'notify-email',
  dark = false,
}: Props) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  );
  const [message, setMessage] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setState('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setState('loading');
    setMessage('');
    try {
      const res = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(
          data.error || 'Something went wrong. Please try again.',
        );
      // Success is shown only after the server confirms the write.
      setState('success');
      setMessage(
        data.message ||
          "You're on the launch list. We'll email you when Voqare goes live.",
      );
    } catch (err) {
      setState('error');
      setMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.',
      );
    }
  }

  if (state === 'success') {
    return (
      <div
        className={`flex items-start gap-3 rounded-2xl border px-5 py-4 ${
          dark ? 'border-white/25 bg-white/10' : 'border-teal/25 bg-teal-pale'
        }`}
        role="status">
        <CheckCircle2
          className={`mt-0.5 h-6 w-6 shrink-0 ${dark ? 'text-sage' : 'text-teal'}`}
          aria-hidden
        />
        <div>
          <p className={`font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
            You&rsquo;re on the list.
          </p>
          <p className={`text-sm ${dark ? 'text-white/80' : 'text-muted'}`}>
            {message}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          id={id}
          type="email"
          autoComplete="email"
          value={email}
          onValueChange={(v) => {
            setEmail(v);
            if (state === 'error') setState('idle');
          }}
          placeholder="Enter your email address"
          isDisabled={state === 'loading'}
          startContent={
            <Mail className="h-5 w-5 shrink-0 text-muted" aria-hidden />
          }
          radius="full"
          size="lg"
          variant="bordered"
          classNames={{
            inputWrapper: dark
              ? 'bg-white/10 border-white/30 text-white'
              : 'bg-white border-line',
            input: dark ? 'text-white placeholder:text-white/60' : 'text-ink',
          }}
          aria-label="Email address"
        />
        <Button
          type="submit"
          color="primary"
          radius="full"
          size="lg"
          isLoading={state === 'loading'}
          startContent={
            state === 'loading' ? undefined : (
              <Bell className="h-5 w-5" aria-hidden />
            )
          }
          className="shrink-0 font-semibold">
          {state === 'loading' ? 'Joining…' : 'Join the launch list'}
        </Button>
      </div>
      {state === 'error' && (
        <p
          className={`mt-3 text-sm font-semibold ${dark ? 'text-amber-200' : 'text-[#b3261e]'}`}
          role="alert">
          {message}
        </p>
      )}
      <p className={`mt-3 text-xs ${dark ? 'text-white/70' : 'text-muted'}`}>
        One email when we launch, plus early-access updates. No spam, no sharing
        your email.
      </p>
    </form>
  );
}

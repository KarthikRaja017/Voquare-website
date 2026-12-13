import Image from 'next/image';

/**
 * Voqare logo - transparent glossy blue-to-green "V" mark with medical cross and pulse line.
 * Rendered directly without a background box.
 */
export default function Logo({
  size = 'md',
  tone = 'light',
}: {
  size?: 'sm' | 'md';
  tone?: 'light' | 'dark';
}) {
  const mark = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const wordmark = tone === 'dark' ? 'text-white' : 'text-teal-deep';
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`relative inline-block shrink-0 ${mark}`}>
        <Image
          src="/brand_assets/Voquare-brand-logo.png"
          alt="Voqare logo"
          fill
          sizes={size === 'sm' ? '36px' : '44px'}
          className="object-contain"
          unoptimized
          priority
        />
      </span>
      <span
        className={`font-display text-[26px] font-semibold leading-none tracking-tight ${wordmark}`}>
        Voqare
      </span>
    </span>
  );
}

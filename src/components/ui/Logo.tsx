import Image from 'next/image';

/**
 * Voquare logo - generated mark (teal "V" with a pulse line), used untouched.
 * The mark has a white background, so it always sits in a white rounded tile.
 */
export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const tile = size === 'sm' ? 'h-9 w-9 rounded-lg' : 'h-11 w-11 rounded-xl';
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`relative inline-block shrink-0 overflow-hidden bg-white shadow-sm ring-1 ring-line ${tile}`}>
        <Image
          src="/brand_assets/voquare-logo.png"
          alt="Voquare logo"
          fill
          sizes="44px"
          className="object-cover"
          priority
        />
      </span>
      <span className="font-display text-[26px] font-semibold leading-none tracking-tight text-teal-deep">
        Voquare
      </span>
    </span>
  );
}

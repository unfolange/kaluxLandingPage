import type { IconName } from "@/lib/agro-data";

/*
 * Line icons for produce and protein, drawn on a 32px grid with the same
 * stroke language as the rest of the site's line drawings: 1.6px, round
 * joins, currentColor. Decorative: always aria-hidden, the name is in the text.
 */
const PATHS: Record<IconName, React.ReactNode> = {
  aguacate: (
    <>
      <path d="M16 3c-3.6 0-5.6 3.6-6.6 7.6C8 15.6 5.5 17.6 5.5 21.5a10.5 10.5 0 0 0 21 0c0-3.9-2.5-5.9-3.9-10.9C21.6 6.6 19.6 3 16 3Z" />
      <circle cx="16" cy="21" r="4.2" />
    </>
  ),
  tomate: (
    <>
      <path d="M16 9.5c-6.5 0-10.5 3.6-10.5 9 0 5.4 4.7 9 10.5 9s10.5-3.6 10.5-9c0-5.4-4-9-10.5-9Z" />
      <path d="M10.5 9.8 16 11.6l5.5-1.8M13 13l3-1.4 3 1.4M16 11.6V5.5" />
    </>
  ),
  papa: (
    <>
      <path d="M6.5 19.5C5 13.6 9.5 8 16.5 8c6 0 10.3 3.5 9.6 8.8-.7 5.6-5.4 8.7-10.8 8.7-4.6 0-7.8-2.4-8.8-6Z" />
      <circle cx="12" cy="15" r=".9" fill="currentColor" stroke="none" />
      <circle cx="19" cy="13" r=".9" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="20" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  cebolla: (
    <>
      <path d="M16 3.5c0 4.5-9.5 7.5-9.5 15a9.5 9.5 0 0 0 19 0c0-7.5-9.5-10.5-9.5-15Z" />
      <path d="M16 10c-2.5 2.8-4.2 5.6-4.2 9M16 10c2.5 2.8 4.2 5.6 4.2 9M13.5 28.2l-.8 1.8M16 28.4V30M18.5 28.2l.8 1.8" />
    </>
  ),
  limon: (
    <>
      <path d="M5 16c0-5.2 5-9 11-9s11 3.8 11 9-5 9-11 9-11-3.8-11-9Z" />
      <path d="M3 16h2M27 16h2M11 13.5c1.4-1.4 3.2-2 5-2" />
    </>
  ),
  brocoli: (
    <>
      <path d="M9.5 17.5a4.5 4.5 0 0 1-.9-8.9 5.5 5.5 0 0 1 10.3-2.2 4.8 4.8 0 0 1 4.6 7.6 4 4 0 0 1-1.5 3.5Z" />
      <path d="M12.5 17.5 13.8 28h4.4l1.3-10.5M16 21v4" />
    </>
  ),
  mango: (
    <>
      <path d="M7.5 22.5C4.5 14.5 10.2 5.5 19 5.5c5 0 7.4 3.6 6.6 8.6-1 6.6-6.8 12.4-12.6 12.4-2.6 0-4.5-1.2-5.5-4Z" />
      <path d="M19 5.5c.3-1.8 1.4-3 3.2-3.3M19.5 5.2c2.4-1.8 5.2-1.8 6.5-.2-2 1.4-4.2 1.4-6.5.2Z" />
    </>
  ),
  platano: (
    <>
      <path d="M6.5 7.5C8 19 15.5 25 27.5 23.5c-1.6 3.4-6.6 5.2-11.6 4.3C9.5 26.6 4.5 19 6.5 7.5Z" />
      <path d="M6.5 7.5 5.6 4.2M9.5 13.5c1.8 5.4 6 9 12 10.2" />
    </>
  ),
  zanahoria: (
    <>
      <path d="M22.5 9.5c-2.9-1.4-6.1-.4-8 2.3L6 26l14.2-8.5c2.8-1.7 3.8-5 2.3-8Z" />
      <path d="M22.5 9.5 26 4M22.5 9.5l5.5-1.2M22.5 9.5l.6-5.8M12.5 17.5l2 2M16 14.5l2 2" />
    </>
  ),
  vaina: (
    <>
      <path d="M4.5 23c6.5 1.2 14.5-3.8 19.6-14 .9-1.8 3-1.6 2.9.4C26 19 17.4 27 7 26.4c-2-.1-2.6-3.2-2.5-3.4Z" />
      <circle cx="11.5" cy="22" r="1.6" />
      <circle cx="16.5" cy="18.5" r="1.6" />
      <circle cx="20.5" cy="14" r="1.6" />
    </>
  ),
  lechuga: (
    <>
      <path d="M16 27c-6.1 0-11-3.9-11-9 0-3.4 1.7-5.6 4-6.8C9.3 7.8 12.3 5 16 5s6.7 2.8 7 6.2c2.3 1.2 4 3.4 4 6.8 0 5.1-4.9 9-11 9Z" />
      <path d="M16 27V11.5M16 17.5l-4-3.5M16 21.5l5-4.5" />
    </>
  ),
  fruta: (
    <>
      <path d="M16 9.5c-3-2-10-2-10 7 0 6 4 11.5 8 11.5 1 0 1.2-.8 2-.8s1 .8 2 .8c4 0 8-5.5 8-11.5 0-9-7-9-10-7Z" />
      <path d="M16 9.5c0-2.6.8-4.6 2.6-6M17.5 6.5c2-1.6 4.8-1.6 6.2 0-1.9 1.6-4.4 1.6-6.2 0Z" />
    </>
  ),
  uva: (
    <>
      <circle cx="12" cy="11.5" r="3.2" />
      <circle cx="19" cy="11.5" r="3.2" />
      <circle cx="15.5" cy="17" r="3.2" />
      <circle cx="9.5" cy="17.5" r="3.2" />
      <circle cx="21.5" cy="17.5" r="3.2" />
      <circle cx="15.5" cy="23.5" r="3.2" />
      <path d="M15.5 8.3V4.5l3-1.5" />
    </>
  ),
  melon: (
    <>
      <path d="M4 13h24a12 12 0 0 1-24 0Z" />
      <path d="M7.5 13a8.5 8.5 0 0 0 17 0" />
      <circle cx="12.5" cy="17" r=".9" fill="currentColor" stroke="none" />
      <circle cx="16" cy="18.5" r=".9" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="17" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  pollo: (
    <>
      <path d="M21.5 4c4.1 0 7 2.9 7 7 0 6.2-7 11-12.2 10.4-2.9-.3-4.8-2.4-4.8-5.3C11.5 9.8 16.6 4 21.5 4Z" />
      <path d="m13 19.5-5 5" />
      <circle cx="6.3" cy="24" r="1.8" />
      <circle cx="8.6" cy="26.4" r="1.8" />
    </>
  ),
  huevo: (
    <>
      <path d="M16 3.5c-5 0-9 8-9 14.5a9 9 0 0 0 18 0c0-6.5-4-14.5-9-14.5Z" />
      <path d="M11.5 18.5c0 2.5 1.6 4.4 4 5" />
    </>
  ),
  pescado: (
    <>
      <path d="M3.5 16c4-5.6 10-7.8 15.8-6 3.1 1 5.2 3.2 6.2 6-1 2.8-3.1 5-6.2 6-5.8 1.8-11.8-.4-15.8-6Z" />
      <path d="m25.5 16 4-5v10ZM15 11c1.2 3.2 1.2 6.8 0 10" />
      <circle cx="9" cy="14.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  res: (
    <>
      <path d="M8.5 6.5c6-3.2 15.2-.6 17.4 6.6 2 6.6-2.3 13.4-9.3 13.4-5 0-6.2-3.7-9.3-6C3.2 17.5 1.6 10.2 8.5 6.5Z" />
      <circle cx="15" cy="13.5" r="3" />
      <path d="M18 14.5c2.5 1 4 3 4 5.5" />
    </>
  ),
  cerdo: (
    <>
      <circle cx="16" cy="17.5" r="10" />
      <ellipse cx="16" cy="20.5" rx="4.2" ry="3" />
      <path d="M8.6 10.8 7.5 4.5l5.8 3M23.4 10.8l1.1-6.3-5.8 3" />
      <circle cx="14.5" cy="20.5" r=".8" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="20.5" r=".8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14.5" r=".9" fill="currentColor" stroke="none" />
      <circle cx="20" cy="14.5" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  yuca: (
    <>
      <path d="M5 25.5c1.5-6 8-14.6 15.6-18.4 3.2-1.6 5.8 1.2 4.3 4.3C21.2 19 12.6 25.4 6.6 27c-1 .3-1.9-.5-1.6-1.5Z" />
      <path d="m20.6 7.1 2.2-3.3M25 11.4l3.4-1.8M12 19l2.5 2.5" />
    </>
  ),
  mazorca: (
    <>
      <path d="M16 4c-3.5 0-5.5 5-5.5 11s2 11 5.5 11 5.5-5 5.5-11S19.5 4 16 4Z" />
      <path d="M11 13h10M10.6 17.5h10.8M11 22h10M16 4v22" />
      <path d="M10.5 15c-3 2-4.5 6-4 12 3-1 6-3 6.5-6M21.5 15c3 2 4.5 6 4 12-3-1-6-3-6.5-6" />
    </>
  ),
  hierba: (
    <>
      <path d="M16 28V12M16 20c-2-4-6-5-9-4 1.5 3.5 5 5 9 4ZM16 16c2-4 6-5 9-4-1.5 3.5-5 5-9 4ZM16 12c-1.8-3.2-1.2-6.5 0-8.5 1.2 2 1.8 5.3 0 8.5Z" />
    </>
  ),
};

type ProduceIconProps = {
  name: IconName;
  className?: string;
};

export function ProduceIcon({ name, className }: ProduceIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className ?? "h-5 w-5"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

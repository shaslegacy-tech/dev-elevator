import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="DEV ELEVATORS home" className="group flex shrink-0 items-center gap-3 sm:gap-4">
      <svg viewBox="0 0 88 88" role="img" aria-label="DE elevator monogram" className="h-12 w-12 shrink-0 sm:h-[58px] sm:w-[58px]">
        <rect x="2" y="2" width="84" height="84" rx="18" fill="#0b1b31" />
        <path d="M17 18h23c17 0 27 10 27 26S57 70 40 70H17V18Zm14 13v26h9c8 0 13-5 13-13s-5-13-13-13h-9Z" fill="#fff" />
        <path d="M67 19h7v50h-7z" fill="#c5a15b" />
        <path d="m70.5 27 4 6h-8l4-6Zm0 34-4-6h8l-4 6Z" fill="#c5a15b" />
      </svg>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="text-[22px] font-black tracking-[0.12em] text-[#0b1b31] sm:text-[27px]">DEV</span>
        <span className="mt-1 text-[13px] font-bold tracking-[0.22em] text-[#0b1b31] sm:text-[16px]">ELEVATORS</span>
        <span className="mt-2 hidden text-[8px] font-semibold tracking-[0.19em] text-slate-500 sm:block">LIFT CONTRACTORS</span>
      </span>
    </Link>
  );
}

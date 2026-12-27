import Image from "next/image";
import Link from "next/link";

type LogoProps = { inverse?: boolean; compact?: boolean };

export default function Logo({ inverse = false, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="DEV ELEVATORS home"
      className="group inline-flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3"
    >
      <Image
        src="/images/logo/dev-elevator-icon.png"
        alt=""
        width={72}
        height={72}
        priority
        className={`h-11 w-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:h-[58px] sm:w-[58px] ${compact ? "lg:h-12 lg:w-12" : ""}`}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`font-black tracking-[0.08em] ${inverse ? "text-white" : "text-[#0B1F44]"} text-[20px] sm:text-[25px]`}>DEV</span>
        <span className={`mt-1 text-[12px] font-extrabold tracking-[0.15em] sm:text-[15px] ${inverse ? "text-white" : "text-[#0B1F44]"}`}>ELEVATORS</span>
        {!compact && (
          <span className={`mt-1.5 hidden text-[7px] font-semibold tracking-[0.18em] sm:block ${inverse ? "text-white/65" : "text-slate-500"}`}>
            ELEVATING PEOPLE &amp; SPACES
          </span>
        )}
      </span>
    </Link>
  );
}

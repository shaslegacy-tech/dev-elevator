import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="DEV ELEVATORS home" className="flex shrink-0 items-center gap-3">
      <Image
        src="/images/logo/dev-elevator-icon.png"
        alt="DEV ELEVATORS emblem"
        width={74}
        height={74}
        priority
        className="h-14 w-14 object-contain sm:h-16 sm:w-16"
      />
      <span className="flex flex-col leading-none">
        <span className="text-[25px] font-black tracking-[0.04em] text-primary-blue sm:text-[29px]">DEV</span>
        <span className="mt-1 text-[17px] font-extrabold tracking-[0.18em] text-primary-blue sm:text-[19px]">ELEVATORS</span>
        <span className="mt-2 hidden text-[8px] font-semibold tracking-[0.13em] text-slate-500 sm:block">LIFT CONTRACTORS</span>
      </span>
    </Link>
  );
}
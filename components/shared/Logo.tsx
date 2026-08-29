import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Dev Elevator Home"
      className="flex shrink-0 items-center gap-3"
    >
      {/* Logo Symbol */}
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-primary-blue">
        {/* Red left accent */}
        <div className="absolute left-0 top-0 h-full w-5 bg-primary-red" />

        {/* Elevator-inspired D */}
        <div className="relative ml-1 h-10 w-8 rounded-r-full bg-white">
          <div className="absolute bottom-2 left-2 top-2 w-2 rounded-sm bg-primary-blue" />
        </div>
      </div>

      {/* Logo Text */}
      <div className="leading-none">
        <div className="text-[28px] font-black tracking-tight text-primary-red">
          DEV
        </div>

        <div className="mt-1 text-[22px] font-extrabold tracking-wide text-primary-blue">
          ELEVATOR
        </div>

        <div className="mt-1.5 text-[7px] font-bold tracking-[0.16em] text-slate-500">
          MOVE SAFELY, REACH EASILY
        </div>
      </div>
    </Link>
  );
}
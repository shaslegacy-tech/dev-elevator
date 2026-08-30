import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Dev Elevator Home"
      className="
        flex
        shrink-0
        items-center
        gap-5

        max-xl:gap-3
        max-md:gap-2.5
        max-sm:gap-2
      "
    >
      {/* Logo Icon */}
      <div
        className="
          flex
          h-[74px]
          w-[120px]
          shrink-0
          items-center
          justify-center
          px-3

          max-xl:h-[64px]
          max-xl:w-[102px]
          max-xl:px-2

          max-md:h-[58px]
          max-md:w-[88px]

          max-sm:h-[52px]
          max-sm:w-[76px]
          max-sm:px-1
        "
      >
        <Image
          src="/images/logo/dev-elevator-icon.png"
          alt="Dev Elevator Logo"
          width={96}
          height={81}
          priority
          className="
            h-auto
            w-[96px]
            object-contain

            max-xl:w-[82px]
            max-md:w-[72px]
            max-sm:w-[62px]
          "
        />
      </div>

      {/* Divider */}
      <div
        className="
          h-[64px]
          w-px
          shrink-0
          bg-slate-300

          max-xl:h-[54px]
          max-md:h-[48px]
          max-sm:h-[42px]
        "
      />

      {/* Logo Text */}
      <div
        className="
          flex
          h-[74px]
          flex-col
          justify-center
          whitespace-nowrap

          max-xl:h-[64px]
          max-md:h-[58px]
          max-sm:h-[52px]
        "
      >
        {/* DEV */}
        <div
          className="
            text-[30px]
            font-black
            leading-[1]
            tracking-tight
            text-primary-red

            max-xl:text-[26px]
            max-md:text-[23px]
            max-sm:text-[20px]
          "
        >
          DEV
        </div>

        {/* ELEVATOR */}
        <div
          className="
            mt-1
            text-[28px]
            font-extrabold
            leading-[1]
            tracking-wide
            text-primary-blue

            max-xl:text-[24px]
            max-md:text-[21px]
            max-sm:text-[18px]
          "
        >
          ELEVATORS
        </div>

        {/* Tagline */}
        <div
          className="
            mt-2
            text-[8px]
            font-bold
            leading-none
            tracking-[0.22em]
            text-slate-600

            max-xl:mt-1.5
            max-xl:text-[6px]

            max-md:text-[5px]
            max-md:tracking-[0.16em]

            max-sm:mt-1
            max-sm:text-[4px]
            max-sm:tracking-[0.12em]
          "
        >
          MOVE SAFELY, REACH EASILY
        </div>
      </div>
    </Link>
  );
}
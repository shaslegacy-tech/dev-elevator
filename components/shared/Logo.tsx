import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="DEV ELEVATORS home"
      className="flex min-w-0 shrink-0 items-center"
    >
      <Image
        src="/images/logo/dev-elevators-brand.svg"
        alt="DEV ELEVATORS — Elevating People & Spaces"
        width={460}
        height={95}
        priority
        sizes="(max-width: 640px) 245px, (max-width: 1024px) 290px, 330px"
        className="h-auto w-[238px] sm:w-[270px] lg:w-[300px] xl:w-[320px]"
      />
    </Link>
  );
}

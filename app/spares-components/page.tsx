import Link from "next/link";

export default function SparesComponentsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary-blue-dark py-24 md:py-32">
        {/* Top Accent */}
        <div className="absolute left-0 top-0 h-1 w-32 bg-primary-red" />

        {/* Decorative Elements */}
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full border border-white/5" />
        <div className="absolute right-0 top-24 h-40 w-40 border border-white/5 bg-white/[0.02]" />

        <div className="container-custom relative z-10">
          {/* Breadcrumb */}
          <div className="mb-16 flex items-center gap-3 text-sm text-slate-400">
            <Link
              href="/"
              className="transition hover:text-white"
            >
              Home
            </Link>

            <span>/</span>

            <span className="text-white">
              Spares & Components
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            {/* Left Content */}
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                  RELIABLE COMPONENTS
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">
                Quality Spares.
                <br />

                <span className="text-slate-300">
                  Reliable Performance.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Quality elevator spare parts and components designed to
                support safe operation, reliable performance and long-term
                maintenance requirements.
              </p>
            </div>

            {/* Right Info Card */}
            <div className="border border-white/10 bg-white/[0.03] p-8 md:p-10">
              <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                DEV ELEVATOR
              </div>

              <h2 className="mt-5 text-2xl font-bold leading-snug text-white">
                Supporting Every Stage of Your Elevator&apos;s Lifecycle.
              </h2>

              <p className="mt-5 leading-7 text-slate-300">
                From replacement parts to essential components, we help
                maintain dependable elevator performance with reliable
                solutions suited to your requirements.
              </p>

              <div className="mt-8 grid grid-cols-2 border-t border-white/10 pt-6">
                <div>
                  <div className="text-3xl font-bold text-white">
                    Quality
                  </div>

                  <div className="mt-2 text-sm text-slate-400">
                    Components
                  </div>
                </div>

                <div className="border-l border-white/10 pl-6">
                  <div className="text-3xl font-bold text-white">
                    Reliable
                  </div>

                  <div className="mt-2 text-sm text-slate-400">
                    Support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Components Categories */}
        <section className="bg-slate-50 py-20 md:py-28">
        <div className="container-custom">
            
            {/* Section Header */}
            <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                COMPONENT CATEGORIES
                </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
                Essential Components.
                <br />

                <span className="text-slate-500">
                Reliable Elevator Performance.
                </span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Explore a range of elevator components designed to support safe,
                efficient and dependable operation across different elevator systems.
            </p>
            </div>

            {/* Cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            
            {/* Card 01 */}
            <div className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:shadow-xl">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                01
                </div>

                <h3 className="mt-6 text-2xl font-bold text-primary-blue-dark">
                Control Panels
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                Reliable elevator control systems designed to support smooth,
                efficient and dependable operation.
                </p>

                <div className="mt-8 h-px w-full bg-slate-200 transition group-hover:bg-primary-red" />
            </div>

            {/* Card 02 */}
            <div className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:shadow-xl">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                02
                </div>

                <h3 className="mt-6 text-2xl font-bold text-primary-blue-dark">
                Elevator Doors
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                Durable door systems and components designed for safe, smooth
                and reliable elevator access.
                </p>

                <div className="mt-8 h-px w-full bg-slate-200 transition group-hover:bg-primary-red" />
            </div>

            {/* Card 03 */}
            <div className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:shadow-xl">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                03
                </div>

                <h3 className="mt-6 text-2xl font-bold text-primary-blue-dark">
                Traction & Drive
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                Essential drive and traction components engineered for reliable
                movement and efficient elevator performance.
                </p>

                <div className="mt-8 h-px w-full bg-slate-200 transition group-hover:bg-primary-red" />
            </div>

            {/* Card 04 */}
            <div className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:shadow-xl">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                04
                </div>

                <h3 className="mt-6 text-2xl font-bold text-primary-blue-dark">
                Safety Components
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                Safety-focused components designed to support dependable
                operation and passenger protection.
                </p>

                <div className="mt-8 h-px w-full bg-slate-200 transition group-hover:bg-primary-red" />
            </div>

            {/* Card 05 */}
            <div className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:shadow-xl">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                05
                </div>

                <h3 className="mt-6 text-2xl font-bold text-primary-blue-dark">
                Electrical Components
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                Electrical parts and systems supporting efficient control,
                operation and long-term reliability.
                </p>

                <div className="mt-8 h-px w-full bg-slate-200 transition group-hover:bg-primary-red" />
            </div>

            {/* Card 06 */}
            <div className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:shadow-xl">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                06
                </div>

                <h3 className="mt-6 text-2xl font-bold text-primary-blue-dark">
                Cabin & Interior
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                Interior components and accessories designed to improve comfort,
                appearance and everyday elevator usability.
                </p>

                <div className="mt-8 h-px w-full bg-slate-200 transition group-hover:bg-primary-red" />
            </div>

            </div>
        </div>
        </section>

        {/* Why Choose Our Components */}
        <section className="relative overflow-hidden bg-primary-blue-dark py-20 md:py-28">
        {/* Decorative Elements */}
        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full border border-white/5" />
        <div className="absolute bottom-0 left-0 h-1 w-40 bg-primary-red" />

        <div className="container-custom relative z-10">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            
            {/* Left Content */}
            <div>
                <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    WHY DEV ELEVATOR
                </span>
                </div>

                <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                Built for
                <br />

                <span className="text-slate-300">
                    Reliable Performance.
                </span>
                </h2>

                <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
                Elevator performance depends on the quality and reliability of
                every component. Our solutions are selected to support dependable
                operation, efficient maintenance and long-term performance.
                </p>

                <p className="mt-5 max-w-xl leading-8 text-slate-400">
                From essential replacement parts to critical elevator components,
                we help you choose solutions suited to your equipment and
                operational requirements.
                </p>

                {/* Small Stats */}
                <div className="mt-10 grid max-w-md grid-cols-2 gap-8 border-t border-white/10 pt-8">
                <div>
                    <div className="text-4xl font-bold text-white">
                    Quality
                    </div>

                    <p className="mt-2 text-sm text-slate-400">
                    Components
                    </p>
                </div>

                <div className="border-l border-white/10 pl-8">
                    <div className="text-4xl font-bold text-white">
                    Trusted
                    </div>

                    <p className="mt-2 text-sm text-slate-400">
                    Support
                    </p>
                </div>
                </div>
            </div>

            {/* Benefits */}
            <div className="grid gap-5 sm:grid-cols-2">
                
                {/* Benefit 01 */}
                <div className="border border-white/10 bg-white/[0.03] p-7 transition hover:border-primary-red">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    01
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                    Reliable Quality
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                    Components selected to support dependable elevator operation
                    and long-term performance.
                </p>
                </div>

                {/* Benefit 02 */}
                <div className="border border-white/10 bg-white/[0.03] p-7 transition hover:border-primary-red">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    02
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                    Technical Support
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                    Professional guidance to help identify suitable components
                    for your elevator requirements.
                </p>
                </div>

                {/* Benefit 03 */}
                <div className="border border-white/10 bg-white/[0.03] p-7 transition hover:border-primary-red">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    03
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                    Maintenance Ready
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                    Practical component solutions designed to support efficient
                    servicing and ongoing maintenance.
                </p>
                </div>

                {/* Benefit 04 */}
                <div className="border border-white/10 bg-white/[0.03] p-7 transition hover:border-primary-red">
                <div className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    04
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                    Long-Term Reliability
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                    Dependable components and support focused on maintaining
                    consistent performance over time.
                </p>
                </div>

            </div>
            </div>
        </div>
        </section>

        {/* Components Enquiry CTA */}
        <section className="relative overflow-hidden bg-[#F7F8FA] py-20 lg:py-24">
        {/* Decorative top line */}
        <div className="absolute left-0 top-0 h-1 w-40 bg-red-500" />

        <div className="container-custom">
            <div className="relative overflow-hidden border border-slate-200 bg-white px-8 py-12 shadow-sm md:px-14 lg:px-16 lg:py-16">
            
            {/* Decorative circle */}
            <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-slate-200" />

            {/* Decorative bottom-left circle */}
            <div className="absolute -bottom-20 -left-16 h-40 w-40 rounded-full border border-slate-200" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                
                {/* Left Content */}
                <div>
                <div className="mb-8 flex items-center gap-4">
                    <span className="h-px w-12 bg-red-500" />

                    <span className="text-xs font-bold tracking-[0.35em] text-red-500">
                    NEED THE RIGHT COMPONENTS?
                    </span>
                </div>

                <h2 className="max-w-3xl text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
                    Let&apos;s Find the Right Parts for
                    <br />
                    Your Elevator.
                </h2>

                <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
                    Speak with our team about your elevator requirements, replacement
                    parts and component needs. We&apos;ll help you find reliable solutions
                    suited to your system.
                </p>
                </div>

                {/* Right Buttons */}
                <div className="flex w-full flex-col gap-4 lg:w-56">
                <a
                    href="/contact"
                    className="flex h-14 items-center justify-center bg-red-600 px-8 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-red-700"
                >
                    GET A QUOTE
                </a>

                <a
                    href="/contact"
                    className="flex h-14 items-center justify-center border border-primary-blue-dark/20 px-8 text-sm font-bold tracking-[0.12em] text-primary-blue-dark transition hover:border-red-500 hover:text-red-500"
                >
                    CONTACT US
                </a>
                </div>

            </div>
            </div>
        </div>
        </section>
    </>
  );
}
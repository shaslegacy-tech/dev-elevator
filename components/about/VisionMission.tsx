import {
  Award,
  HeartHandshake,
  ShieldCheck,
  Target,
  Users,
  Zap,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "We prioritize safety standards and reliable practices in every elevator solution we deliver.",
  },
  {
    icon: Award,
    title: "Quality Focus",
    description:
      "We focus on dependable products, professional workmanship and long-term performance.",
  },
  {
    icon: Zap,
    title: "Reliable Solutions",
    description:
      "Our solutions are designed to deliver smooth, efficient and dependable vertical mobility.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Commitment",
    description:
      "We build long-term relationships through responsive service and dedicated customer support.",
  },
];

export default function VisionMission() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="container-custom">
        {/* Vision & Mission */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Vision */}
          <div className="border border-slate-200 bg-white p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center bg-primary-blue text-primary-red">
              <Target size={27} />
            </div>

            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-primary-red" />

              <span className="text-xs font-bold tracking-[0.2em] text-primary-red">
                OUR VISION
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-primary-blue md:text-4xl">
              Moving Towards a Smarter Future.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              To become a trusted name in vertical mobility by delivering safe,
              innovative and reliable elevator solutions that improve the way
              people move within modern buildings.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-primary-blue p-8 text-white md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center bg-white/10 text-primary-red">
              <Users size={27} />
            </div>

            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-primary-red" />

              <span className="text-xs font-bold tracking-[0.2em] text-primary-red">
                OUR MISSION
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Delivering Reliability at Every Level.
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Our mission is to provide professional elevator installation,
              modernization and maintenance services while maintaining the
              highest standards of safety, quality and customer satisfaction.
            </p>
          </div>
        </div>

        {/* Core Values Header */}
        <div className="mx-auto mt-24 max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-primary-red" />

            <span className="text-xs font-bold tracking-[0.22em] text-primary-red">
              WHAT DEFINES US
            </span>

            <span className="h-px w-12 bg-primary-red" />
          </div>

          <h2 className="text-4xl font-bold leading-tight text-primary-blue md:text-5xl">
            Our Core Values.
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            The principles that guide our work, relationships and commitment
            to every project.
          </p>
        </div>

        {/* Values */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="group border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center bg-primary-blue text-primary-red transition group-hover:bg-primary-red group-hover:text-white">
                  <Icon size={25} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-primary-blue">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
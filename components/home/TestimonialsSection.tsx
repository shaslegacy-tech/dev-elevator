import {
  Building2,
  Quote,
  Settings,
  Star,
  Users,
  Wrench,
} from "lucide-react";

const testimonials = [
  {
    name: "Project Client",
    role: "Residential Project",
    quote:
      "Dev Elevator provided a smooth and professional installation experience. The team was responsive, knowledgeable and completed the work with great attention to safety.",
  },
  {
    name: "Facility Manager",
    role: "Commercial Building",
    quote:
      "Professional service, reliable support and excellent coordination throughout the project. We are very satisfied with the overall installation and maintenance support.",
  },
  {
    name: "Operations Team",
    role: "Industrial Facility",
    quote:
      "The team understood our operational requirements and delivered a reliable elevator solution suited to our facility. Their technical support has been dependable.",
  },
];

const stats = [
  {
    icon: Building2,
    value: "50+",
    label: "Installations",
  },
  {
    icon: Users,
    value: "300+",
    label: "Happy Clients",
  },
  {
    icon: Settings,
    value: "250+",
    label: "Maintenance",
  },
  {
    icon: Wrench,
    value: "10+",
    label: "Years Experience",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-20 lg:py-24">
      <div className="container-custom mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-primary-red" />

            <p className="section-eyebrow text-primary-red">
              Client Trust
            </p>

            <span className="h-px w-12 bg-primary-red" />
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl leading-tight text-primary-blue">
            Trusted by Clients.
            <br />

            <span className="text-slate-800">
              Built on Reliability.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
            We focus on delivering dependable elevator solutions, professional
            service and long-term support for every project.
          </p>
        </div>

        {/* Testimonials */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="relative border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Quote Icon */}
              <div className="flex h-12 w-12 items-center justify-center bg-primary-red text-white">
                <Quote size={22} />
              </div>

              {/* Rating */}
              <div className="mt-6 flex gap-1 text-primary-red">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="mt-6 leading-7 text-slate-600">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Client */}
              <div className="mt-8 border-t border-slate-200 pt-6">
                <h3 className="font-bold text-primary-blue">
                  {testimonial.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {testimonial.role}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-14 grid border border-slate-200 bg-white grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`flex items-center justify-center gap-5 px-8 py-9 ${
                  index !== stats.length - 1
                    ? "border-b border-slate-200 md:border-b-0 md:border-r"
                    : ""
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center bg-primary-blue text-primary-red">
                  <Icon size={24} />
                </div>

                <div>
                  <p className="text-3xl font-extrabold text-primary-blue">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
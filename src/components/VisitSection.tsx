const details = [
  { label: "Address", value: "123 Cozy Lane, Your City", icon: "📍" },
  { label: "Hours", value: "Mon-Sun, 9 AM - 10 PM", icon: "🕘" },
  { label: "Phone", value: "+91 98765 43210", icon: "☎" },
  { label: "Instagram", value: "@youmeuscafe", icon: "📷" },
];

export function VisitSection() {
  return (
    <section id="visit" className="px-4 py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">
            visit us
          </p>
          <h2 className="mt-3 text-4xl font-black text-coffee sm:text-5xl">
            Your table is waiting with something warm.
          </h2>
          <p className="mt-5 max-w-xl text-base font-semibold leading-8 text-coffee/70">
            Drop by for a morning latte, a Friday dessert date, or a cozy night
            catch-up under soft lights.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/72 p-5 shadow-soft backdrop-blur sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-[1.25rem] bg-cream p-5 shadow-sm transition hover:-translate-y-1 hover:bg-white"
              >
                <p className="mb-4 text-3xl">{detail.icon}</p>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-caramel">
                  {detail.label}
                </p>
                <p className="mt-2 text-lg font-black text-coffee">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
          <a
            href="tel:+919876543210"
            className="mt-5 flex w-full justify-center rounded-full bg-gradient-to-r from-coral to-peach px-6 py-4 text-base font-black text-coffee shadow-glow transition hover:-translate-y-1"
          >
            Book a Table
          </a>
        </div>
      </div>
    </section>
  );
}

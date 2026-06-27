import { highlights } from "@/data/highlights";
import { cn } from "@/lib/utils";

export function CafeHighlights() {
  return (
    <section className="px-4 py-16">
      <div className="section-shell">
        <div className="mb-9 max-w-2xl animate-fade-up">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">
            cafe highlights
          </p>
          <h2 className="mt-3 text-4xl font-black text-coffee sm:text-5xl">
            Tiny joys, poured fresh.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <article
              key={item.title}
              className={cn(
                "soft-noise rounded-[1.75rem] p-6 shadow-soft transition duration-300 hover:-translate-y-2 hover:rotate-1",
                item.className,
              )}
            >
              <div className="mb-8 text-4xl">{item.icon}</div>
              <h3 className="text-2xl font-black">{item.title}</h3>
              <p className="mt-3 text-sm font-semibold leading-6 opacity-80">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

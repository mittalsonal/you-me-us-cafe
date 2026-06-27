import Image from "next/image";
import { menuItems } from "@/data/menuItems";

export function MenuPreview() {
  return (
    <section id="menu" className="px-4 py-20">
      <div className="section-shell">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">
              menu preview
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-black text-coffee sm:text-5xl">
              Colorful cravings for every mood.
            </h2>
          </div>
          <p className="max-w-sm text-base font-semibold leading-7 text-coffee/70">
            Sweet, bright, cozy favorites that look as happy as they taste.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="group overflow-hidden rounded-[1.75rem] bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-glow"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t ${item.accent} opacity-85`} />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-coral shadow-soft">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-black text-coffee">
                    {item.name}
                  </h3>
                  <p className="rounded-full bg-cream px-3 py-1 text-sm font-black text-caramel">
                    {item.price}
                  </p>
                </div>
                <p className="mt-3 text-sm font-semibold leading-6 text-coffee/68">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

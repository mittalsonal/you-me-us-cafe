import Image from "next/image";
import { galleryItems } from "@/data/galleryItems";
import { cn } from "@/lib/utils";

export function GallerySection() {
  return (
    <section id="gallery" className="px-4 py-20">
      <div className="section-shell">
        <div className="mb-10 text-center">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">
            gallery
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-black text-coffee sm:text-5xl">
            Little frames of cafe happiness.
          </h2>
        </div>

        <div className="grid auto-rows-[240px] gap-5 md:grid-cols-3">
          {galleryItems.map((item) => (
            <article
              key={item.caption}
              className={cn(
                "group relative overflow-hidden rounded-[1.75rem] bg-white shadow-soft",
                item.span,
              )}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee/72 via-coffee/10 to-transparent opacity-70 transition group-hover:opacity-95" />
              <p className="absolute bottom-5 left-5 translate-y-3 rounded-full bg-white/86 px-4 py-2 text-sm font-black lowercase text-coffee opacity-0 shadow-soft backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.caption}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

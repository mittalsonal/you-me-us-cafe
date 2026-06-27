import Image from "next/image";

const heroImages = [
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden px-4 pb-20 pt-32 sm:pt-36"
    >
      <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-candy/50 blur-3xl animate-blob" />
      <div className="absolute right-8 top-48 -z-10 h-64 w-64 rounded-full bg-mint/40 blur-3xl animate-blob [animation-delay:1.5s]" />
      <div className="absolute bottom-14 left-8 -z-10 h-80 w-80 rounded-full bg-peach/45 blur-3xl animate-blob [animation-delay:3s]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden text-3xl sm:text-4xl">
        <span className="absolute left-[8%] top-32 animate-float">☕</span>
        <span className="absolute right-[16%] top-28 animate-float-slow">✨</span>
        <span className="absolute left-[12%] bottom-28 animate-float-slow">🥐</span>
        <span className="absolute right-[7%] bottom-36 animate-float">💖</span>
        <span className="absolute left-[46%] top-24 hidden animate-float md:block">⭐</span>
      </div>

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1fr_0.92fr]">
        <div className="animate-fade-up">
          <p className="mb-5 inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-black text-coral shadow-soft backdrop-blur">
            cozy coffee, cute dates, sweet little celebrations
          </p>
          <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-normal text-coffee sm:text-7xl lg:text-8xl">
            A little cafe for big feelings.
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-coffee/75 sm:text-xl">
            Where coffee feels warmer, conversations feel sweeter, and every
            table has a story.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="button-shine animate-shine rounded-full bg-gradient-to-r from-coral via-peach to-butter px-8 py-4 text-center text-base font-black text-coffee shadow-glow transition hover:-translate-y-1"
            >
              Explore Menu
            </a>
            <a
              href="#visit"
              className="rounded-full border-2 border-coffee/15 bg-white/70 px-8 py-4 text-center text-base font-black text-coffee shadow-soft backdrop-blur transition hover:-translate-y-1 hover:border-coral"
            >
              Visit Us
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-[500px] animate-fade-up [animation-delay:0.18s]">
          <div className="absolute left-3 top-9 h-72 w-56 rotate-[-8deg] overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-soft transition hover:rotate-[-5deg] sm:left-0">
            <Image
              src={heroImages[0]}
              alt="Warm latte on a colorful cafe table"
              fill
              sizes="(max-width: 768px) 55vw, 280px"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute right-0 top-0 h-80 w-64 rotate-[7deg] overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-glow transition hover:rotate-[4deg]">
            <Image
              src={heroImages[1]}
              alt="Cozy cafe interior with warm lights"
              fill
              sizes="(max-width: 768px) 60vw, 320px"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute bottom-0 left-1/2 h-56 w-72 -translate-x-1/2 overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-soft">
            <Image
              src={heroImages[2]}
              alt="Sweet dessert beside coffee"
              fill
              sizes="(max-width: 768px) 80vw, 360px"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-24 left-1 rounded-3xl bg-white/85 px-5 py-4 shadow-soft backdrop-blur">
            <p className="text-2xl">💫</p>
            <p className="text-sm font-black text-coffee">warm tables</p>
          </div>
        </div>
      </div>
    </section>
  );
}

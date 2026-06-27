import Image from "next/image";

const storyImages = [
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=900&q=85",
];

export function StorySection() {
  return (
    <section id="story" className="px-4 py-20">
      <div className="section-shell relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-candy/55 via-butter/60 to-mint/50 p-6 shadow-soft sm:p-10 lg:p-14">
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/40" />
        <div className="absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-coral/20" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[0.95fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-caramel">
              our story
            </p>
            <h2 className="mt-3 text-4xl font-black text-coffee sm:text-5xl">
              Built for slow mornings and sweet pauses.
            </h2>
            <p className="mt-6 text-lg font-semibold leading-8 text-coffee/76">
              you + me = us was made for slow mornings, long conversations,
              first dates, best friends, solo journaling, and tiny
              celebrations.
            </p>
            <p className="mt-5 text-base font-medium leading-8 text-coffee/68">
              Every corner is designed to feel personal: warm sunlight, playful
              plates, soft music, and enough color to make an ordinary day feel
              a little more loved.
            </p>
          </div>

          <div className="relative h-[460px]">
            <div className="absolute left-0 top-6 h-72 w-[58%] rotate-[-5deg] overflow-hidden rounded-[2rem] border-8 border-white shadow-soft">
              <Image
                src={storyImages[0]}
                alt="A bright cafe breakfast table"
                fill
                sizes="(max-width: 1024px) 60vw, 330px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 h-80 w-[64%] rotate-[5deg] overflow-hidden rounded-[2rem] border-8 border-white shadow-glow">
              <Image
                src={storyImages[1]}
                alt="A cozy cafe counter with warm lighting"
                fill
                sizes="(max-width: 1024px) 70vw, 390px"
                className="object-cover"
              />
            </div>
            <div className="absolute right-5 top-4 rounded-full bg-white px-5 py-3 text-2xl shadow-soft">
              💕
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

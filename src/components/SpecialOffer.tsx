export function SpecialOffer() {
  return (
    <section className="px-4 py-20">
      <div className="section-shell overflow-hidden rounded-[2rem] bg-coffee p-1 shadow-glow">
        <div className="soft-noise relative overflow-hidden rounded-[1.8rem] bg-gradient-to-r from-coral via-peach to-mint px-6 py-14 text-center sm:px-10">
          <div className="absolute left-6 top-8 text-4xl animate-float">☕</div>
          <div className="absolute bottom-8 right-8 text-4xl animate-float-slow">
            🍓
          </div>
          <p className="relative text-sm font-black uppercase tracking-[0.24em] text-coffee/65">
            friday special
          </p>
          <h2 className="relative mx-auto mt-4 max-w-3xl text-4xl font-black leading-tight text-coffee sm:text-6xl">
            Come for the coffee, stay for the feeling.
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-lg font-bold leading-8 text-coffee/76">
            Buy 1 coffee and get 1 dessert at 20% off every Friday.
          </p>
          <a
            href="#visit"
            className="relative mt-9 inline-flex rounded-full bg-white px-8 py-4 text-base font-black text-coral shadow-soft transition hover:-translate-y-1 hover:text-coffee"
          >
            Plan Your Visit
          </a>
        </div>
      </div>
    </section>
  );
}

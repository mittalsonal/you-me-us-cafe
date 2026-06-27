const socials = ["Instagram", "Facebook", "Pinterest"];

export function Footer() {
  return (
    <footer className="px-4 pb-8 pt-16">
      <div className="section-shell rounded-[2rem] bg-coffee px-6 py-10 text-cream shadow-soft sm:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-3xl font-black">you + me = us</p>
            <p className="mt-3 text-sm font-semibold text-cream/70">
              made with warmth, coffee, and tiny moments.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social}
                href="#home"
                className="rounded-full border border-cream/20 px-4 py-2 text-sm font-bold text-cream/75 transition hover:border-coral hover:bg-coral hover:text-white"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

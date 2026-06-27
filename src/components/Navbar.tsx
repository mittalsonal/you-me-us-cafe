const links = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/70 bg-white/55 px-4 py-3 shadow-soft backdrop-blur-2xl sm:px-6">
        <a
          href="#home"
          className="text-base font-black tracking-normal text-coffee sm:text-xl"
        >
          you + me = us
        </a>

        <div className="hidden items-center gap-1 rounded-full bg-white/45 p-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-bold text-coffee/75 transition hover:bg-white hover:text-coral"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#visit"
          className="button-shine rounded-full bg-gradient-to-r from-coral via-peach to-mint px-4 py-2 text-sm font-black text-coffee shadow-glow transition hover:-translate-y-0.5 hover:shadow-soft sm:px-5"
        >
          Book a Table
        </a>
      </nav>
    </header>
  );
}

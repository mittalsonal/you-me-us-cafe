export type Highlight = {
  title: string;
  description: string;
  icon: string;
  className: string;
};

export const highlights: Highlight[] = [
  {
    title: "Fresh Coffee",
    description: "Small-batch brews, silky lattes, and warm cups made slowly.",
    icon: "☕",
    className: "bg-caramel text-white",
  },
  {
    title: "Handmade Desserts",
    description: "Soft cakes, golden waffles, and sweet bites baked with care.",
    icon: "🍰",
    className: "bg-candy text-coffee",
  },
  {
    title: "Cozy Corners",
    description: "Window seats, tiny tables, and sunshine made for lingering.",
    icon: "🌞",
    className: "bg-butter text-coffee",
  },
  {
    title: "Happy Conversations",
    description: "A cheerful place for first dates, best friends, and little wins.",
    icon: "💌",
    className: "bg-mint text-coffee",
  },
];

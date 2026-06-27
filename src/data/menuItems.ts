export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag: string;
  image: string;
  accent: string;
};

// Replace these stock URLs with original cafe photos when available.
export const menuItems: MenuItem[] = [
  {
    name: "Rose Latte",
    description: "Velvety espresso with rose cream and a blush of sweetness.",
    price: "₹220",
    tag: "Try this",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",
    accent: "from-candy to-coral",
  },
  {
    name: "Caramel Cloud Coffee",
    description: "Cold coffee, whipped caramel, and a soft vanilla finish.",
    price: "₹240",
    tag: "Try this",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
    accent: "from-peach to-caramel",
  },
  {
    name: "Strawberry Pancakes",
    description: "Fluffy stacks with berries, cream, and maple sunshine.",
    price: "₹310",
    tag: "Try this",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=85",
    accent: "from-coral to-candy",
  },
  {
    name: "Chocolate Waffle",
    description: "Crisp waffle, dark chocolate drizzle, and toasted crumbs.",
    price: "₹290",
    tag: "Try this",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=85",
    accent: "from-caramel to-coffee",
  },
  {
    name: "Mint Cooler",
    description: "Fresh mint, citrus fizz, crushed ice, and a happy sparkle.",
    price: "₹190",
    tag: "Try this",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    accent: "from-mint to-lavender",
  },
  {
    name: "Berry Cheesecake",
    description: "Creamy cheesecake with berry ribbons and buttery crust.",
    price: "₹270",
    tag: "Try this",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",
    accent: "from-lavender to-candy",
  },
];

export type GalleryItem = {
  caption: string;
  image: string;
  span: string;
};

// Swap these remote stock images for your own cafe moments later.
export const galleryItems: GalleryItem[] = [
  {
    caption: "coffee dates",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=85",
    span: "md:row-span-2",
  },
  {
    caption: "sunny corners",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",
    span: "",
  },
  {
    caption: "sweet bites",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    span: "",
  },
  {
    caption: "tiny moments",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    span: "md:row-span-2",
  },
  {
    caption: "best friend talks",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=85",
    span: "",
  },
  {
    caption: "weekend mood",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
    span: "",
  },
];

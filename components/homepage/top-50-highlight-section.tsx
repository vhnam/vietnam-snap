"use client";

import Image from "next/image";
import { useMemo } from "react";

// Mock data: 50 items with varied aspect ratios for masonry
const TOP_50_ITEMS = Array.from({ length: 50 }, (_, i) => ({
  id: `top50-${i + 1}`,
  author: `Tác giả ${((i % 25) + 1).toString().padStart(2, "0")}`,
  title: `Tác phẩm ${i + 1}`,
  // Varied aspect ratios: some portrait, some landscape, some square
  width: [400, 500, 600, 450, 550][i % 5],
  height: [600, 400, 500, 700, 450][i % 5],
  seed: `top50-${i}`,
}));

function getImageUrl(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

export function Top50HighlightSection() {
  const items = useMemo(() => TOP_50_ITEMS, []);

  return (
    <section aria-labelledby="top-50-highlight-title">
      <div className="w-full px-6 py-16 md:py-24 lg:px-12">
        <h2
          id="top-50-highlight-title"
          className="font-display text-3xl lg:text-5xl"
        >
          50 tác phẩm nổi bật
        </h2>
        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {items.map((item) => (
            <MasonryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MasonryCard({ item }: { item: (typeof TOP_50_ITEMS)[number] }) {
  const src = getImageUrl(item.seed, item.width, item.height);

  return (
    <div className="group relative mb-4 break-inside-avoid overflow-hidden rounded-sm bg-white shadow-sm transition-shadow hover:shadow-md">
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${item.width} / ${item.height}` }}
      >
        <Image
          src={src}
          alt={item.title}
          width={item.width}
          height={item.height}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <p className="w-full truncate px-3 py-3 font-sans text-sm font-medium text-white">
            {item.author}
          </p>
        </div>
      </div>
    </div>
  );
}

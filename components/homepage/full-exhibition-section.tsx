"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 24;

// Mock: 600+ entries with author and title for filtering
const ALL_WORKS = Array.from({ length: 620 }, (_, i) => ({
  id: `work-${i + 1}`,
  author: `Tác giả ${(i % 260) + 1}`,
  title: `Tác phẩm ${i + 1}`,
  seed: `exhibition-${i}`,
}));

function getImageUrl(seed: string, size = 400) {
  return `https://picsum.photos/seed/${seed}/${size}/${size}`;
}

export function FullExhibitionSection() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const hasMore = visibleCount < ALL_WORKS.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, ALL_WORKS.length));
  }, []);

  return (
    <section aria-labelledby="full-exhibition-title">
      <div className="w-full px-6 py-16 md:py-24 lg:px-12">
        <h2
          id="full-exhibition-title"
          className="font-display text-3xl lg:text-5xl"
        >
          Toàn Bộ Tác Phẩm
        </h2>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-sm text-neutral-500">
            {ALL_WORKS.length} tác phẩm
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {ALL_WORKS.slice(0, visibleCount).map((item) => (
            <article
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-sm bg-neutral-100"
            >
              <Image
                src={getImageUrl(item.seed)}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </article>
          ))}
        </div>
        {hasMore && (
          <div className="mt-12 flex justify-center">
            <Button size="lg" onClick={loadMore} className="min-w-[200px]">
              Xem thêm
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

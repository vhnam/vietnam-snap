"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";

import WinnersData from "@/data/winners.json";

export function AwardWinnersSection() {
  return (
    <section aria-labelledby="award-winners-title">
      <div className="w-full px-4 md:px-6 py-16 md:py-24 lg:px-12">
        <h2
          id="award-winners-title"
          className="font-display text-3xl lg:text-5xl"
        >
          Tác Phẩm Đạt Giải
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {WinnersData.data.map((item, idx) => (
            <BlurFade key={item.id} delay={0.25 + idx * 0.05} inView>
              <article className=" group flex flex-col overflow-hidden rounded-sm bg-primary hover:bg-white transition-shadow transition-colors duration-300 hover:shadow-lg">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                  <span
                    className={cn(
                      "absolute top-2 right-2 text-xs font-medium uppercase tracking-widest px-2 py-1 rounded-sm",
                      "bg-primary text-primary-foreground",
                    )}
                  >
                    {item.award}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 text-black">
                  <h3 className="mt-2text-lg font-bold tracking-wide uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm">{item.author}</p>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

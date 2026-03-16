import { IconChevronDown } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      aria-label="Triển lãm nhiếp ảnh"
      className="min-h-screen flex items-center justify-center"
    >
      <div className="w-full px-6 py-24 md:py-32 lg:px-12 text-center">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
          Triển lãm nhiếp ảnh
        </p>
        <h1 className="mt-4 font-display text-5xl font-normal tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Vietnam Snap
          <br />
          <span className="text-primary">by Sony</span>
        </h1>
        <p className="mt-8 font-sans text-sm md:text-lg leading-relaxed">
          Những khoảnh khắc Việt Nam qua ống kính
        </p>
        <Button className="mt-8 animate-bounce" size="icon" variant="ghost">
          <IconChevronDown className="text-muted-foreground" />
        </Button>
      </div>
    </section>
  );
}

import { HeroSection } from "@/components/homepage/hero-section";
import { AwardWinnersSection } from "@/components/homepage/award-winner-section";
import { Top50HighlightSection } from "@/components/homepage/top-50-highlight-section";
import { FullExhibitionSection } from "@/components/homepage/full-exhibition-section";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <Separator />
      <AwardWinnersSection />
      <Top50HighlightSection />
      <FullExhibitionSection />
    </div>
  );
}

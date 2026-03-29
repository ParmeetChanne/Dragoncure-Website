import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Gap } from "@/components/sections/Gap";
import { IntroducingDragoncure } from "@/components/sections/IntroducingDragoncure";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Research } from "@/components/sections/Research";
import { Recognition } from "@/components/sections/Recognition";
import { Partners } from "@/components/sections/Partners";
import { Vision } from "@/components/sections/Vision";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Gap />
        <IntroducingDragoncure />
        <HowItWorks />
        <Research />
        <Recognition />
        <Partners />
        <Vision />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

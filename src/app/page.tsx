import { Suspense } from "react";
import Hero from "@/components/Hero";
import Signature from "@/components/Signature";
import CrustStory from "@/components/CrustStory";
import Menu from "@/components/Menu";
import Delivery from "@/components/Delivery";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import StickyOrder from "@/components/StickyOrder";

// Each section is its own Suspense boundary so React hydrates them in separate,
// interruptible chunks instead of one long main-thread task on phones.
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <main>
        <Hero />
        <Suspense>
          <Signature />
        </Suspense>
        <Suspense>
          <CrustStory />
        </Suspense>
        <Suspense>
          <Menu />
        </Suspense>
        <Suspense>
          <Delivery />
        </Suspense>
        <Suspense>
          <Reviews />
        </Suspense>
        <Suspense>
          <Visit />
        </Suspense>
      </main>
      <Footer />
      <Suspense>
        <StickyOrder />
      </Suspense>
    </>
  );
}

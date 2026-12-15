import { MotionObserver } from "@/components/motion/motion-observer";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { HoverRedraw } from "@/components/motion/hover-redraw";
import { SiteFooter } from "@/components/layout/site-footer";
import { GetInvolved } from "./sections/get-involved";
import { Hero } from "./sections/hero";
import { HowItWorks } from "./sections/how-it-works";
import { Proof } from "./sections/proof";
import { Team } from "./sections/team";
import { Trust } from "./sections/trust";
import { WhyItMatters } from "./sections/why-it-matters";

/** Landing page: Figma "Direction A" sections stacked in order (option 1 of each). */
export function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <WhyItMatters />
        <HowItWorks />
        <Proof />
        <Team />
        <Trust />
        <GetInvolved />
      </main>
      <SiteFooter />
      {/* Last in the page tree: its effect runs once the page has hydrated */}
      <MotionObserver />
      {/* Drives every [data-drift] (barrier and team cards, the proof list, terminal, pathway card, right-hand steps, cloud plates) */}
      <ScrollDrift />
      {/* [hover] Diagrams re-trace their lines under the pointer ([data-redraw] hosts) */}
      <HoverRedraw />
    </>
  );
}

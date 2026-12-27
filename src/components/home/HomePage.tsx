import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { SiteFooter } from "@/components/home/SiteFooter";
import { Strip } from "@/components/home/Strip";
import { Trust } from "@/components/home/Trust";
import { Workspace, Questions } from "@/components/home/Workspace";
import { MotionPreferences } from "@/components/providers/MotionPreferences";

export function HomePage() {
  return (
    <>
      <MotionPreferences />
      <a className="skip-link" href="#manifesto">
        Skip to content
      </a>
      <div className="site">
        <main>
          <Hero />
          <Strip />
          <Manifesto />
          <Workspace />
          <Trust />
          <Questions />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

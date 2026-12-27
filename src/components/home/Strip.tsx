"use client";

import { Reveal } from "@/components/ui/Reveal";
import { Icon, icons } from "@/components/ui/Icon";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function Strip() {
  const { scrollTo } = useSmoothScroll();

  return (
    <Reveal className="strip">
      <button className="scroll-cue" type="button" onClick={() => scrollTo("#manifesto")}>
        <span>SCROLL DOWN</span>
        <span className="arrow-disc">
          <Icon icon={icons.arrowDown} />
        </span>
      </button>
    </Reveal>
  );
}

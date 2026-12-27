"use client";

import { useRef } from "react";
import Link from "next/link";
import { useInView } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { localRuntimes, siteConfig, cloudProviders } from "@/data/site";

const groups = {
  Coding: {
    Chat: "Ask questions and attach files.",
    Agent: "Inspect a project and approve edits.",
    Skills: "Reuse a review or release checklist.",
    "MCP tools": "Connect tools the agent can call.",
  },
  Knowledge: {
    "Deep Research": "Save a report with linked sources.",
    Library: "Find passages in your own files.",
    Documents: "Draft, revise and export PDFs.",
    Memory: "Recall preferences across conversations.",
  },
  Planning: {
    Notes: "Keep checklists and reminders.",
    Tasks: "Run a job on a schedule.",
    Calendar: "Sync events with CalDAV.",
    Contacts: "Keep an address book or sync CardDAV.",
  },
  "Media & models": {
    Gallery: "Organize images in tagged albums.",
    "Image editor": "Remove backgrounds or upscale an image.",
    Cookbook: "Check model fit before a download.",
    Compare: "Review model outputs side by side.",
  },
};

export function Trust() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const live = usePrefersReducedMotion() || inView;

  return (
    <section
      className="trust-section"
      id="trust"
      aria-labelledby="trustHeading"
      ref={ref}
    >
      <Reveal as="h2" className="trust-heading" id="trustHeading">
        Own your models.
        <br />
        Know where data goes.
      </Reveal>
      <div className="ownership">
        <Reveal className="model-choice" step={1}>
          <h3 className="trust-count">
            <CountUp value={siteConfig.providerCount} suffix="+" start={live} /> model
            providers
          </h3>
          <h4>On your desktop</h4>
          <p>
            Run a local model to keep prompts and replies on your machine. Connect{" "}
            {localRuntimes.join(", ")} or another compatible server.
          </p>
          <h4>On a hosted service</h4>
          <p>
            Use a larger model without running it yourself. The provider receives the
            prompts and context you send. Web searches also leave your machine.
          </p>
          <p>{cloudProviders}</p>
          <Link href="/docs/providers/">Connect a model ↗</Link>
        </Reveal>
        <Reveal className="directory" step={2}>
          <h3 className="trust-count">
            <CountUp value={siteConfig.moduleCount} start={live} /> workspace modules
          </h3>
          {Object.entries(groups).map(([label, items]) => (
            <details key={label} name="modules">
              <summary>
                {label}
                <span>{Object.keys(items).join(" · ")}</span>
              </summary>
              <dl>
                {Object.entries(items).map(([name, description]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ))}
          <Link href="/docs/modules/">Browse the module guides ↗</Link>
        </Reveal>
      </div>
    </section>
  );
}

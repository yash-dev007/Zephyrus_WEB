"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Link from "next/link";
import { Icon, icons, moduleIcons } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const workflows = [
  {
    name: "Agent",
    icon: "tasks",
    title: "Review the plan before the edit.",
    copy: "Choose a project folder and start in Plan mode. The agent can inspect your files while you review its checklist. Approve the plan to let it make changes and run tests.",
    prompt: "Why can I save a task with a blank title?",
    steps: [
      "Trace the form submission",
      "Reject empty and whitespace-only titles",
      "Run the task editor tests",
    ],
    guide: "modules/agents",
  },
  {
    name: "Research",
    icon: "research",
    title: "Follow a claim to its source.",
    copy: "Deep Research breaks a question into searches, compares evidence across rounds and saves a report. Open the citations to see where each finding came from.",
    prompt: "Which local runtime fits our team’s hardware?",
    steps: [
      "Compare supported GPUs",
      "Check memory requirements",
      "Export a cited HTML report",
    ],
    guide: "modules/research",
  },
  {
    name: "Documents",
    icon: "documents",
    title: "Ask your own files.",
    copy: "Import PDFs into your library and ask questions in chat. Zephyrus retrieves relevant passages for the model. Draft the result in the document editor and revisit earlier versions.",
    prompt: "What changed between the two design briefs?",
    steps: [
      "Find both briefs in the library",
      "Compare the launch requirements",
      "Draft a summary for the team",
    ],
    guide: "modules/chat",
  },
  {
    name: "Memory",
    icon: "memory",
    title: "Keep the details that matter.",
    copy: "Save preferences you want to carry into future chats. Zephyrus searches memories for relevant context, so you can start a fresh conversation without repeating project conventions.",
    prompt: "Remember how we write release notes.",
    steps: [
      "Lead with user-facing changes",
      "Group fixes by module",
      "Include links to the original issues",
    ],
    guide: "modules/memory",
  },
] as const;

const questions = [
  [
    "Is Zephyrus free?",
    "Zephyrus is open source under the MIT license. You can run it on your own hardware without a subscription. Hosted models and search services may charge for usage.",
    "getting-started",
  ],
  [
    "What do I need on my desktop?",
    "You can run the workspace on Windows, macOS or Linux. If you connect to a hosted model or another model server, you do not need a dedicated GPU on your desktop. For local models, memory requirements depend on the model and runtime.",
    "installation",
  ],
  [
    "Can I work offline?",
    "Once the app, runtime and model are installed, you can chat with a local model offline. Live web research, cloud models and external services need a connection.",
    "providers",
  ],
  [
    "Can I use a model I already run?",
    "Yes. Connect Ollama, LM Studio or an OpenAI-compatible endpoint in Settings. If you’re choosing a new model, Cookbook can check whether it fits your hardware before you download it.",
    "providers",
  ],
  [
    "What stays on my machine?",
    "With the default setup, Zephyrus stores workspace data on your server. Local inference keeps model requests local. Hosted providers, web searches and connected tools receive the data you send through them.",
    "self-hosting",
  ],
  [
    "How do I connect my tools?",
    "Add an MCP server to expose its tools to the agent. Review the tools and permissions before enabling them. For repeatable procedures, you can also import a SKILL.md file.",
    "mcp-tools",
  ],
  [
    "Do I need Docker?",
    "Docker Compose is the quickest way to start. You can also install Zephyrus with Python 3.11 or later. On first sign-in, change the admin password and connect a model in Settings.",
    "installation",
  ],
];

export function Workspace() {
  const track = useRef<HTMLDivElement>(null);
  const destination = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    function resumeTracking() {
      destination.current = null;
    }
    const controller = new AbortController();
    for (const event of ["wheel", "touchstart", "keydown", "scrollend", "resize"]) {
      window.addEventListener(event, resumeTracking, {
        passive: true,
        signal: controller.signal,
      });
    }
    return () => controller.abort();
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (reduced) return;
    const position = progress * workflows.length;
    // A direct selection can pass several panels during native smooth scrolling.
    if (destination.current !== null) {
      if (Math.abs(position - destination.current) > 0.05) return;
      destination.current = null;
    }
    setActive((current) => {
      if (position >= current - 0.06 && position <= current + 1.06) return current;
      return Math.min(workflows.length - 1, Math.floor(position));
    });
  });

  function selectWorkflow(index: number) {
    setActive(index);
    const node = track.current;
    if (!node || reduced) return;
    const range = node.getBoundingClientRect();
    const offset =
      range.top +
      ((range.height - document.documentElement.clientHeight) * (index + 0.5)) /
        workflows.length;
    if (Math.abs(offset) < 1) return;
    destination.current = index + 0.5;
    window.scrollBy({ top: offset, behavior: "smooth" });
  }

  return (
    <section id="workspace" className="tour" aria-labelledby="tour-title">
      <Reveal as="h2" id="tour-title">
        Inside the workspace.
      </Reveal>
      <div className="workflow-track" ref={track}>
        <div className="workflow-stage">
          <fieldset className="workflows">
            <legend className="sr-only">Choose a workflow</legend>
            {workflows.map(({ name, icon, title, copy, prompt, steps, guide }, index) => (
              <div className="workflow" key={name}>
                <input
                  className="sr-only"
                  type="radio"
                  name="workflow"
                  id={icon}
                  checked={index === active}
                  onChange={() => selectWorkflow(index)}
                />
                <Reveal as="label" className="nav-link" htmlFor={icon} step={1}>
                  {active === index && (
                    <motion.span
                      aria-hidden="true"
                      className="nav-slider"
                      layoutId="workflow-pill"
                      transition={{
                        duration: reduced ? 0 : 0.48,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  )}
                  <span>{name}</span>
                </Reveal>
                <article>
                  <Reveal className="workflow-copy" step={2}>
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                      <Link href={`/docs/${guide}/`}>
                        Read the guide <Icon icon={icons.arrowUp} className="arrow-ne" />
                      </Link>
                    </div>
                  </Reveal>
                  <Reveal className="workflow-scene" step={3}>
                    <div className="workflow-sheet">
                      <span>
                        <Icon icon={moduleIcons[icon]} /> {name} / Example
                      </span>
                      <p>{prompt}</p>
                      <ol>
                        {steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </Reveal>
                </article>
              </div>
            ))}
          </fieldset>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section id="faq" className="questions" aria-labelledby="questions-title">
      <Reveal as="h2" id="questions-title">
        Before you start.
      </Reveal>
      <div>
        {questions.map(([question, answer, guide], index) => (
          <Reveal as="details" key={question} step={Math.min(index + 1, 3)}>
            <summary>{question}</summary>
            <p>
              {answer} <Link href={`/docs/${guide}/`}>Learn more</Link>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon, icons } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import {
  footerColumns,
  quickstartCommands,
  quickstartUrl,
  siteConfig,
} from "@/data/site";

export function SiteFooter() {
  const [copyStatus, setCopyStatus] = useState("Copy commands");
  async function copyCommands() {
    try {
      await navigator.clipboard.writeText(quickstartCommands.join("\n"));
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select commands below");
    }
  }

  const { scrollTo } = useSmoothScroll();

  const handleSectionLink = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault();
    scrollTo(hash);
    try {
      window.history.pushState(null, "", hash);
    } catch {
      // Scrolling still works if history is unavailable.
    }
  };

  return (
    <footer id="setup" className="site-footer" aria-labelledby="footerTitle">
      <div className="footer-shell">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <Reveal as="div" className="footer-eyebrow">
              Windows / macOS / Linux
            </Reveal>
            <Reveal as="h2" className="footer-title" id="footerTitle" step={1}>
              Self-host
              <br />
              your AI.
            </Reveal>
            <Reveal as="p" className="footer-copy" step={2}>
              Start with Git and Docker Compose, or install with Python 3.11+. Use the
              temporary password in the logs to sign in as admin. Change it in Settings,
              then connect your model.
            </Reveal>
            <Reveal as="div" className="footer-actions" step={3}>
              <Link className="footer-btn primary" href="/docs/getting-started/">
                Setup guide
                <Icon icon={icons.arrowUp} className="arrow-ne" />
              </Link>
              <ExternalLink
                className="footer-btn ghost"
                href={siteConfig.github}
                showArrow
              >
                View source
              </ExternalLink>
            </Reveal>
          </div>

          <Reveal
            as="div"
            className="footer-term"
            role="group"
            aria-label="Docker quickstart"
            step={4}
          >
            <div className="term-top">
              <span>Docker Compose</span>
              <button type="button" onClick={copyCommands} aria-live="polite">
                {copyStatus}
              </button>
            </div>
            <div className="term-body">
              {quickstartCommands.map((command) => (
                <div className="term-line" key={command}>
                  <span className="term-prompt" aria-hidden="true">
                    $
                  </span>
                  <span>{command}</span>
                </div>
              ))}
              <div className="term-line">
                <span className="term-prompt" aria-hidden="true">
                  →
                </span>
                <span className="term-url">{quickstartUrl}</span>
              </div>
            </div>
            <p className="term-meta">
              Back up the <span className="footer-path">data/</span> folder to keep your
              workspace.
            </p>
          </Reveal>
        </div>

        <div className="footer-main">
          <Reveal as="div" className="footer-identity">
            <div className="footer-lockup">
              <img
                src="/assets/img/zephyrus-mark.png"
                alt=""
                width={125}
                height={138}
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
              <span className="footer-word">Zephyrus</span>
            </div>
            <p className="footer-tag">{siteConfig.tagline}</p>
            <p className="footer-blurb">
              An open-source desktop workspace for chat, coding and research.
            </p>
          </Reveal>

          {footerColumns.map((column, columnIndex) => (
            <Reveal
              as="nav"
              className="footer-col"
              aria-label={column.title}
              key={column.title}
              step={columnIndex + 1}
            >
              <h3>{column.title}</h3>
              {column.links.map((link) => {
                if (link.external) {
                  return (
                    <ExternalLink href={link.href} showArrow key={link.label}>
                      {link.label}
                    </ExternalLink>
                  );
                }

                if (!link.href.startsWith("#")) {
                  return (
                    <Link href={link.href} key={link.label}>
                      {link.label}
                    </Link>
                  );
                }

                return (
                  <a
                    href={link.href}
                    key={link.label}
                    onClick={(event) => handleSectionLink(event, link.href)}
                  >
                    {link.label}
                  </a>
                );
              })}
            </Reveal>
          ))}
        </div>

        <Reveal className="footer-mega" aria-hidden="true" step={4}>
          Zephyrus
        </Reveal>

        <Reveal className="footer-bottom" step={5}>
          <span>
            © {siteConfig.copyrightYear} {siteConfig.name}
          </span>
          <span className="footer-status">
            <span className="footer-dot" aria-hidden="true" />
            Local-first
          </span>
          <div className="footer-legal">
            <span>{siteConfig.license}</span>
            <span>V{siteConfig.version}</span>
            <ExternalLink href={siteConfig.github}>
              GitHub <span aria-hidden="true">↗</span>
            </ExternalLink>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

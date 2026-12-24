"use client";

import { useEffect, useRef, useState } from "react";
import ThemeSwitch from "./_components/ThemeSwitch";
import {
  ArrowUpRight,
  Check,
  KeyRound,
  ChevronDown,
  Puzzle,
  ScanSearch,
  Building2,
  Network,
  MapPin,
  Link2,
  Mail,
  MailCheck,
  Menu,
  PlayCircle,
  Wrench,
  X,
} from "lucide-react";

const EMAIL = "support@m365pro.io";
const LINKEDIN = "https://www.linkedin.com/company/cloudcap-technologies";

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

// Fade-in on scroll. Content is visible in the server-rendered HTML (for search
// engines, link previews and no-JS visitors); only elements that start below the
// fold are hidden after mount and revealed as they scroll into view.
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Opened at an anchor (e.g. /#tools): skip the effect so the target is never hidden mid-jump.
    if (window.location.hash) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: state === "shown" ? `${delay}ms` : undefined }}
      className={`transition-all duration-700 ease-out ${
        state === "hidden" ? "translate-y-8 opacity-0" : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Signature element: a terminal session typing real admin commands.
const TERMINAL_LINES = [
  { cmd: "Get-DkimSigningConfig -Identity m365pro.io | Select Enabled", out: "Enabled : True" },
  { cmd: "(Get-MgUser -Filter \"userType eq 'Guest'\" -All).Count", out: "3" },
  { cmd: "Get-MgIdentityConditionalAccessPolicy | Measure-Object | Select Count", out: "Count : 12" },
  { cmd: "az vm list -d --query \"[].powerState\" -o tsv", out: "VM running\nVM running" },
  { cmd: "Get-MgSubscribedSku | Select SkuPartNumber, ConsumedUnits", out: "SPE_E5   148" },
];

function TerminalPanel() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= TERMINAL_LINES.length) return;
    const current = TERMINAL_LINES[lineIndex].cmd;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = reduced
      ? setTimeout(() => setLineIndex(TERMINAL_LINES.length), 0)
      : charIndex < current.length
        ? setTimeout(() => setCharIndex((c) => c + 1), 18)
        : setTimeout(() => {
            setLineIndex((i) => i + 1);
            setCharIndex(0);
          }, 350);
    return () => clearTimeout(t);
  }, [charIndex, lineIndex]);

  return (
    <div className="relative">
      <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-brand-500/30 via-transparent to-transparent" />
      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/95 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          <span className="ml-3 font-mono text-xs text-slate-500">admin@cloudcap: ~</span>
        </div>
        <div
          className="min-h-[300px] space-y-2.5 p-5 font-mono text-[13px] leading-relaxed"
          aria-label="Example PowerShell and Azure CLI session"
        >
          {TERMINAL_LINES.slice(0, lineIndex).map((l) => (
            <div key={l.cmd}>
              <p className="break-words text-slate-300">
                <span className="text-brand-500">PS&gt;</span> {l.cmd}
              </p>
              <p className="whitespace-pre-line pl-4 text-emerald-400">{l.out}</p>
            </div>
          ))}
          <p className="break-words text-slate-300">
            <span className="text-brand-500">PS&gt;</span>{" "}
            {lineIndex < TERMINAL_LINES.length && TERMINAL_LINES[lineIndex].cmd.slice(0, charIndex)}
            <span className="animate-pulse text-brand-400">▍</span>
          </p>
        </div>
      </div>
    </div>
  );
}

type NavItem = { label: string; href: string; external?: boolean; note?: string };
type NavEntry = { label: string; href: string; items?: NavItem[] };

function DesktopNav({ nav }: { nav: NavEntry[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const enter = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 150);
  };

  return (
    <nav ref={navRef} className="hidden items-center gap-6 text-sm text-slate-400 lg:flex" aria-label="Main">
      {nav.map((n, i) =>
        n.items ? (
          <div key={n.href} className="relative" onMouseEnter={() => enter(i)} onMouseLeave={leave}>
            <button
              type="button"
              className={`flex items-center gap-1 transition hover:text-brand-400 ${open === i ? "text-brand-400" : ""}`}
              aria-expanded={open === i}
              aria-haspopup="true"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {n.label}
              <ChevronDown className={`h-3.5 w-3.5 transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && (
              <div className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-md">
                  <a
                    href={n.href}
                    onClick={() => setOpen(null)}
                    className="block rounded-lg px-3 py-2 text-xs text-brand-500/80 hover:bg-slate-900 hover:text-brand-400"
                  >
                    All {n.label.toLowerCase()} →
                  </a>
                  {n.items.map((it) => (
                    <a
                      key={it.href}
                      href={it.href}
                      onClick={() => setOpen(null)}
                      {...(it.external ? { target: "_blank", rel: "noopener" } : {})}
                      className="flex items-start justify-between gap-3 rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-900 hover:text-brand-400"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm leading-5">{it.label}</span>
                        {it.note && <span className="block text-xs text-slate-500">{it.note}</span>}
                      </span>
                      {it.external && <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <a key={n.href} href={n.href} className="transition hover:text-brand-400">
            {n.label}
          </a>
        ),
      )}
    </nav>
  );
}

function MobileNav({ nav, onNavigate }: { nav: NavEntry[]; onNavigate: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <>
      {nav.map((n) => (
        <div key={n.href} className="border-b border-slate-800/70">
          <div className="flex items-center justify-between">
            <a href={n.href} onClick={onNavigate} className="block flex-1 py-3 text-slate-300 hover:text-brand-400">
              {n.label}
            </a>
            {n.items && (
              <button
                type="button"
                className="p-3 text-slate-400"
                aria-label={`Show ${n.label}`}
                aria-expanded={expanded === n.href}
                onClick={() => setExpanded(expanded === n.href ? null : n.href)}
              >
                <ChevronDown className={`h-4 w-4 transition ${expanded === n.href ? "rotate-180" : ""}`} />
              </button>
            )}
          </div>
          {n.items && expanded === n.href && (
            <div className="pb-3 pl-3">
              {n.items.map((it) => (
                <a
                  key={it.href}
                  href={it.href}
                  onClick={onNavigate}
                  {...(it.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="flex items-center gap-1 py-2 text-sm text-slate-400 hover:text-brand-400"
                >
                  {it.label}
                  {it.external && <ArrowUpRight className="h-3 w-3" />}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </>
  );
}

function SectionHeading({ tag, title, intro }: { tag: string; title: string; intro?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-sm text-brand-500">$ {tag}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 leading-7 text-slate-400">{intro}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const tools = [
    {
      name: "goqk.link",
      href: "https://goqk.link",
      openLabel: "Open goqk.link",
      extra: { label: "Chrome extension", href: "https://chromewebstore.google.com/detail/goqklink-url-shortener/ijgfblbakkkigilpbcolbankelljgmei" },
      icon: Link2,
      tagline: "Free URL shortener",
      detail:
        "Short, safe links with click counts and custom codes, checked against Google Safe Browsing.",
    },
    {
      name: "Email Security & DNS Checker",
      href: "https://check.m365pro.io",
      openLabel: "Check your domain",
      extra: null as { label: string; href: string } | null,
      icon: MailCheck,
      tagline: "Score + any DNS lookup",
      detail:
        "Grade your domain's email security with fixes and a PDF report, or look up any DNS record (MX, SPF, DMARC, PTR…).",
    },
    {
      name: "Email Header Analyzer",
      href: "https://check.m365pro.io/headers",
      openLabel: "Analyze headers",
      extra: null as { label: string; href: string } | null,
      icon: ScanSearch,
      tagline: "Is this email genuine?",
      detail:
        "Paste an email's headers to see SPF, DKIM and DMARC results, spam verdicts and phishing warnings in plain English.",
    },
    {
      name: "DNS Map",
      href: "https://check.m365pro.io/dns",
      openLabel: "Map a domain",
      extra: null as { label: string; href: string } | null,
      icon: Network,
      tagline: "Subdomains & hosting",
      detail:
        "Map a domain's name servers, mail servers and subdomains, who hosts each IP, a world map and checks for DNSSEC, CAA and dangling records.",
    },
    {
      name: "IP Address Lookup",
      href: "https://check.m365pro.io/ip",
      openLabel: "Look up an IP",
      extra: null as { label: string; href: string } | null,
      icon: MapPin,
      tagline: "Owner, network & reputation",
      detail:
        "Who owns an IP: ASN and provider, registered owner and abuse contact, country, reverse DNS and spam blocklists. Google or Microsoft sign-in.",
    },
    {
      name: "M365 Tenant Lookup",
      href: "https://check.m365pro.io/tenant",
      openLabel: "Look up a tenant",
      extra: null as { label: string; href: string } | null,
      icon: Building2,
      tagline: "Tenant ID, region & sign-in",
      detail:
        "Find any domain's Microsoft 365 tenant ID, region, federation, Seamless SSO, onmicrosoft.com name and services. Work account sign-in.",
    },
    {
      name: "Secret Share",
      href: "https://share.m365pro.io",
      openLabel: "Share a secret",
      extra: null as { label: string; href: string } | null,
      icon: KeyRound,
      tagline: "One-time encrypted links",
      detail:
        "Send passwords and keys with a link that self-destructs after it's read. Encrypted in your browser.",
    },
    {
      name: "Admin & File Tools",
      href: "https://tools.m365pro.io",
      openLabel: "Open the tools",
      extra: null as { label: string; href: string } | null,
      icon: Wrench,
      tagline: "Runs in your browser",
      detail:
        "Image and PDF tools with OCR, certificate toolkit, Microsoft error-code lookup, M365 licence decoder, Entra token & SAML decoder, ImmutableID/SID converter, subnet and password tools.",
    },
    {
      name: "Low Views",
      href: "https://yt.m365pro.io",
      openLabel: "Open Low Views",
      extra: null as { label: string; href: string } | null,
      icon: PlayCircle,
      tagline: "YouTube discovery tool",
      detail:
        "Find YouTube videos with low view counts — content the algorithm doesn't show you.",
    },
  ];

  const NAV: NavEntry[] = [
    {
      label: "Free tools",
      href: "#tools",
      items: tools.flatMap((t) => [
        { label: t.name, href: t.href, external: true, note: t.tagline },
        ...(t.extra ? [{ label: `${t.name} ${t.extra.label}`, href: t.extra.href, external: true }] : []),
      ]),
    },
    { label: "Services", href: "https://cloudcaptechnologies.com/services" },
    { label: "Products", href: "https://cloudcaptechnologies.com/#products" },
    { label: "Pricing", href: "https://cloudcaptechnologies.com/pricing" },
    { label: "Contact", href: "https://cloudcaptechnologies.com/contact" },
  ];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-slate-950 font-sans text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <img src="/cloudcap-mark.svg" alt="" className="h-10 w-auto" />
            <span>
              <span className="block text-base font-bold leading-tight text-white sm:text-lg">
                CloudCap Technologies
              </span>
              <span className="block font-mono text-xs text-brand-500/70">
                Free Microsoft 365 &amp; email tools
              </span>
            </span>
          </a>

          <DesktopNav nav={NAV} />

          <div className="flex items-center gap-2">
          <ThemeSwitch />
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener"
              aria-label="CloudCap Technologies on LinkedIn"
              title="CloudCap Technologies on LinkedIn"
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition hover:border-brand-500/50 hover:text-brand-400"
            >
              <LinkedInIcon />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg border border-brand-500/50 px-4 py-2 text-sm text-brand-400 transition hover:bg-brand-500 hover:text-on-accent"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              {EMAIL}
            </a>
          </div>

          <button
            type="button"
            className="rounded-lg border border-slate-800 p-2 text-slate-300 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-800 px-6 pb-6 pt-2 lg:hidden" aria-label="Mobile">
            <MobileNav nav={NAV} onNavigate={() => setMenuOpen(false)} />
            <a
              href={`mailto:${EMAIL}`}
              className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-3 font-semibold text-on-accent"
            >
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener"
              className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-slate-800 px-4 py-3 text-slate-300"
            >
              <LinkedInIcon /> Follow us on LinkedIn
            </a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden border-b border-slate-800/80">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--j-slate-800)_1px,transparent_1px),linear-gradient(90deg,var(--j-slate-800)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-brand-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              free · no sign-up · runs in your browser
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-[2.9rem]">
              Free Microsoft 365 &amp;{" "}
              <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
                email security
              </span>{" "}
              tools.
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-8 text-slate-400">
              Email security checks, tenant lookup, header analysis, secret sharing and admin utilities, built by
              the engineers at CloudCap Technologies. Free to use.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#tools"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3 font-semibold text-on-accent shadow-lg shadow-brand-500/20 transition hover:bg-brand-400"
              >
                Browse the tools
              </a>
              <a
                href="https://cloudcaptechnologies.com"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-brand-500 hover:text-brand-400"
              >
                CloudCap Technologies <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-slate-400">
              {["Free to use", "No sign-up for most tools", "Built by Microsoft 365 engineers"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2.5} />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <TerminalPanel />
        </div>
      </section>

      {/* Free tools */}
      <section id="tools" className="border-b border-slate-800/80 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            tag="tools"
            title="Free tools we built."
            intro="Small, useful utilities from the CloudCap team — free to use."
          />
          <div className="-mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool, i) => {
              const Icon = tool.icon;
              return (
                <Reveal key={tool.name} delay={i * 100} className="h-full">
                  <div className="flex h-full items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 transition hover:border-brand-500/50">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-brand-500/30 bg-brand-500/10">
                      <Icon className="h-4 w-4 text-brand-400" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white">
                        {tool.name} <span className="font-normal text-brand-500/80">· {tool.tagline}</span>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">{tool.detail}</p>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
                        <a
                          href={tool.href}
                          target="_blank"
                          rel="noopener"
                          className="inline-flex items-center gap-1 text-brand-400 hover:text-brand-300"
                        >
                          {tool.openLabel} <ArrowUpRight className="h-3 w-3" />
                        </a>
                        {tool.extra && (
                          <a
                            href={tool.extra.href}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1 text-slate-300 hover:text-brand-400"
                          >
                            <Puzzle className="h-3 w-3" strokeWidth={2} /> {tool.extra.label}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-16 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="mb-3 font-mono text-sm text-brand-500">$ need-help</p>
              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Need hands-on help with Microsoft 365?
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-slate-400">
                Migrations, security reviews, Zero Trust and email security products from CloudCap Technologies,
                the team behind these tools.
              </p>
              <a
                href="https://cloudcaptechnologies.com"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-8 py-3.5 font-semibold text-on-accent shadow-lg shadow-brand-500/20 transition hover:bg-brand-400"
              >
                Visit cloudcaptechnologies.com <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-1 text-sm font-bold text-slate-300">CloudCap Technologies</p>
            <p>© {new Date().getFullYear()} CloudCap Technologies. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="https://cloudcaptechnologies.com" className="hover:text-brand-400">
              cloudcaptechnologies.com
            </a>
            <a href="https://goqk.link" target="_blank" rel="noopener" className="hover:text-brand-400">
              goqk.link
            </a>
            <a href="https://yt.m365pro.io" target="_blank" rel="noopener" className="hover:text-brand-400">
              Low Views
            </a>
            <a href="https://tools.m365pro.io" target="_blank" rel="noopener" className="hover:text-brand-400">
              free tools
            </a>
            <a href="https://cloudcaptechnologies.com/pricing" className="hover:text-brand-400">
              pricing
            </a>
            <a href="https://cloudcaptechnologies.com/refund" className="hover:text-brand-400">
              refunds
            </a>
            <a href="https://cloudcaptechnologies.com/terms" className="hover:text-brand-400">
              terms
            </a>
            <a href="/privacy" className="hover:text-brand-400">
              privacy
            </a>
            <a href={`mailto:${EMAIL}`} className="hover:text-brand-400">
              {EMAIL}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 hover:text-brand-400"
            >
              <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

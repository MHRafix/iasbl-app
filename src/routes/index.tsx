import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  Car,
  Clock,
  Eye,
  FileCheck,
  Globe2,
  GraduationCap,
  Handshake,
  Headphones,
  HeartPulse,
  Home as HomeIcon,
  Languages,
  LifeBuoy,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
  Stamp,
  Star,
  Target,
  Ticket,
  Umbrella,
  UserCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

import ceoImg from "@/assets/ceo.jpeg";
import chairmanImg from "@/assets/chairman.jpeg";
import gal1 from "@/assets/gallery-1.jpg";
import gal5 from "@/assets/gallery-5.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IASBL — Immigration & Overseas Recruitment Experts" },
      {
        name: "description",
        content:
          "IASBL is a government-approved one-stop immigration and overseas recruitment agency serving 20+ countries with end-to-end support.",
      },
      { property: "og:title", content: "IASBL — Immigration & Overseas Recruitment" },
      {
        property: "og:description",
        content: "A premium one-stop immigration solution trusted by 5,000+ clients worldwide.",
      },
    ],
  }),
  component: HomePage,
});

/* ---------- Small primitives ---------- */

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-primary shadow-soft">
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          {eyebrow}
        </div>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

/* ---------- Navigation ---------- */

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Success Stories", href: "#stories" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-soft">
        <Globe2 className="h-5 w-5" />
      </span>
      <span
        className={
          "font-display text-lg font-bold tracking-tight " +
          (dark ? "text-primary-foreground" : "text-foreground")
        }
      >
        IASBL<span className="text-gold">.</span>
      </span>
    </a>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 " +
        (scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-xl"
          : "bg-transparent")
      }
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-card lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */

function LeaderCard({
  role,
  name,
  title,
  message,
  email,
  whatsapp,
  photo,
}: {
  role: string;
  name: string;
  title: string;
  message: string;
  email: string;
  whatsapp: string;
  photo: string;
}) {
  const waHref = `https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`;
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/90 p-5 shadow-glow backdrop-blur-md">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={photo}
          alt={`${name}, ${title} of IASBL`}
          width={768}
          height={960}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-display text-2xl font-bold text-foreground">{name}</h3>
        <p className="text-sm font-medium text-primary">{title}</p>
        <p className="mt-3 text-sm leading-relaxed text-foreground line-clamp-4 font-semibold">
          <span className="text-gold">“</span>
          {message}
          <span className="text-gold">”</span>
        </p>
      </div>
      <div className="mt-auto flex flex-col gap-2 pt-4">
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          <Mail className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="truncate">{email}</span>
        </a>
        {role === "CEO" && (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cta px-3 py-2.5 text-sm font-semibold text-cta-foreground shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="bg-hero-mesh relative overflow-hidden pt-28 md:pt-32">
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-16 md:px-8 md:pb-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Chairman — 3/12 */}
          <div className="order-2 lg:order-1 lg:col-span-3">
            <LeaderCard
              role="Chairman"
              name="Farhad Hossain"
              title="Founder & Chairman, IASBL"
              message="Welcome to Immigration Advisory Service Bangladesh Limited (IASBL).
Our journey has been built on a legacy of trust, integrity, and excellence in international recruitment and immigration advisory services. Over the years, we have proudly connected Bangladeshi talent with opportunities across Europe, North America, and Asia, earning the confidence of our clients and global partners.
As we look to the future, our ambition is even greater. We are committed to expanding our global reach, strengthening international partnerships, and setting new standards of professionalism to create even more opportunities for generations to come.
I warmly invite our clients, partners, and aspiring professionals to join us as we continue this journey together. With your trust and our commitment, the future of IASBL will be one of shared success, sustainable growth, and global excellence.
Farhad Hossain"
              email="fh@iasbl.com"
              whatsapp="+8801726631567"
              photo={chairmanImg}
            />
          </div>

          {/* Main content — 6/12 */}
          <div className="order-1 flex flex-col items-center text-center lg:order-2 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
              <ShieldCheck className="h-3.5 w-3.5 text-cta" />
              Government-Approved · Est. 2014
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Your passage to a <span className="text-gradient-navy">world without borders.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              End-to-end immigration and overseas recruitment — from your first consultation to
              post-arrival support in 20+ countries. Built on transparency, licensed expertise, and
              outcomes you can trust.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-cta-foreground shadow-elevated transition-transform hover:-translate-y-0.5"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <dl className="mt-10 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                { k: "5,000+", v: "Successful Clients" },
                { k: "20+", v: "Countries" },
                { k: "10+", v: "Years Experience" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-2xl font-bold text-primary md:text-3xl">
                    {s.k}
                  </dt>
                  <dd className="mt-1 text-xs text-muted-foreground md:text-sm">{s.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-cta" /> Govt. License #IMM-2014
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-gold" /> 98% Visa Success
              </span>
            </div>
          </div>

          {/* CEO — 3/12 */}
          <div className="order-3 lg:order-3 lg:col-span-3">
            <LeaderCard
              role="CEO"
              name="Baharul Islam"
              title="Chief Executive Officer, IASBL"
              message="Welcome to Immigration Advisory Service Bangladesh Limited (IASBL).
At IASBL, we are committed to connecting Bangladeshi talent with rewarding career opportunities across Europe, North America, and Asia. With years of experience in international recruitment and immigration advisory services, we have earned the trust of employers and candidates alike through professionalism, integrity, and excellence.
Our vision is to be Bangladesh's most trusted global recruitment and immigration consultancy, creating opportunities that transform lives while building lasting partnerships across the world.
Thank you for your trust. We look forward to being your partner in achieving global success.
Baharul Islam
Chief Executive Officer (CEO)
Immigration Advisory Service Bangladesh Limited (IASBL)"
              email="bi@iasbl.com"
              whatsapp="+8801853777777"
              photo={ceoImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Trust bar ---------- */

function TrustBar() {
  const items = [
    { icon: ShieldCheck, label: "Government License" },
    { icon: BadgeCheck, label: "Recruitment License" },
    { icon: UserCheck, label: "Verified Consultants" },
    { icon: Award, label: "98% Visa Success" },
    { icon: LifeBuoy, label: "End-to-End Support" },
  ];
  return (
    <section className="border-y border-border bg-card">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-4 py-8 md:grid-cols-5 md:py-6">
        {items.map((it) => (
          <div
            key={it.label}
            className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground"
          >
            <it.icon className="h-5 w-5 shrink-0 text-primary" />
            <span className="truncate">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  const pillars = [
    {
      icon: Target,
      t: "Our Mission",
      d: "Make legal migration transparent, affordable and successful for every family we serve.",
    },
    {
      icon: Eye,
      t: "Our Vision",
      d: "A world where opportunity isn't limited by geography — only by ambition.",
    },
    {
      icon: Handshake,
      t: "Our Promise",
      d: "Licensed advice, itemized fees, and one dedicated case manager from start to arrival.",
    },
  ];
  return (
    <section id="about" className="py-24 md:py-32 overflow-x-hidden">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/10 via-transparent to-gold/10 blur-2xl" />
          <div className="grid grid-cols-2 gap-4">
            <img
              src={gal1}
              loading="lazy"
              width={800}
              height={1000}
              alt="IASBL consultants with clients"
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-soft"
            />
            <div className="space-y-4 pt-10">
              <img
                src={gal5}
                loading="lazy"
                width={800}
                height={700}
                alt="Client handshake"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
              />
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <p className="font-display text-3xl font-bold text-primary">10+</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Years leading global migration &amp; recruitment
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <SectionHeader
            align="left"
            eyebrow="We are IASBL"
            title="A decade of moving lives forward — legally, transparently."
            description="IASBL (International Advisory Services & Business Line) is a government-approved immigration and overseas recruitment agency. Since 2014 we have helped 5,000+ students, skilled workers, families and enterprises reach 20+ countries through licensed pathways."
          />
          <div className="mt-8 grid gap-4">
            {pillars.map((p) => (
              <div
                key={p.t}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">{p.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary/90"
          >
            Talk to Us <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */

const SERVICES = [
  {
    icon: Users,
    title: "Immigration Consultation",
    desc: "Personalized roadmap sessions with licensed advisors.",
  },
  {
    icon: Stamp,
    title: "Visa Processing",
    desc: "Filing and follow-through for every visa category.",
  },

  {
    icon: GraduationCap,
    title: "Student Visa",
    desc: "Admissions, SOP, GTE and study permit filing.",
  },
  {
    icon: Plane,
    title: "Visit Visa",
    desc: "Tourist, family and short-stay visas with itinerary support.",
  },
  {
    icon: Building2,
    title: "Business Visa",
    desc: "Investor, entrepreneur and start-up visa pathways.",
  },
  {
    icon: Globe2,
    title: "Overseas Recruitment",
    desc: "Direct placement into vetted global employers.",
  },
  {
    icon: FileCheck,
    title: "Work Permit",
    desc: "Sponsored permit processing with compliant paperwork.",
  },
  {
    icon: BadgeCheck,
    title: "Document Verification",
    desc: "Authenticity checks aligned to embassy standards.",
  },
  {
    icon: Languages,
    title: "Translation",
    desc: "Certified translations accepted by immigration offices.",
  },
  { icon: Stamp, title: "Attestation", desc: "MoFA, HEC and apostille end-to-end handling." },
  {
    icon: HeartPulse,
    title: "Medical Appointment",
    desc: "Panel physician booking and results tracking.",
  },
  {
    icon: Ticket,
    title: "Embassy Appointment",
    desc: "Calendar management for interviews and biometrics.",
  },
  {
    icon: Plane,
    title: "Flight Ticket",
    desc: "Refundable itineraries and confirmed reservations.",
  },
  {
    icon: HomeIcon,
    title: "Accommodation",
    desc: "Verified housing partners in your destination city.",
  },
  {
    icon: Umbrella,
    title: "Travel Insurance",
    desc: "Schengen and worldwide coverage from day one.",
  },
  { icon: Car, title: "Airport Pickup", desc: "Meet-and-greet transfers with licensed drivers." },
  {
    icon: LifeBuoy,
    title: "Post Arrival Support",
    desc: "SIM, banking, orientation and settlement help.",
  },
];

function Services() {
  return (
    <section id="services" className="bg-secondary/40 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Services"
          title="One partner. Every step of your journey."
          description="From the first eligibility check to your first week in a new country — a coordinated suite of services delivered by licensed specialists."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary-soft opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 font-display text-lg font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
              <a
                href="#consultation"
                className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-cta"
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- World Map with pinpoints ---------- */

function WorldMap() {
  return (
    <div className="relative w-full h-full">
      <img
        src="/world.svg"
        alt="World Map"
        className="absolute inset-0 h-full w-full object-cover invert brightness-0"
      />

      {countries.map((item) => (
        <Link key={item.country} to="/portugal">
          <div className={`absolute ${item.position} cursor-pointer`}>
            {/* Ping */}
            <span
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
            h-10 w-10 md:h-16 md:w-16
            rounded-full ${item.color} opacity-20 animate-ping`}
            />

            {/* Pin */}
            <div
              className={`relative flex h-5 w-5 md:h-8 md:w-8 items-center justify-center rounded-full ${item.color} shadow-xl`}
            >
              <MapPin className="text-white" size={10} fill="white" />
              <MapPin className="hidden md:block text-white absolute" size={13} fill="white" />
            </div>

            {/* Label */}
            <div
              className="
            absolute left-6 top-0
            md:left-9
            rounded-xl md:rounded-2xl
            bg-white shadow-xl
            px-2 py-1 md:px-3 md:py-2
            whitespace-nowrap
          "
            >
              <h4 className="text-[10px] md:text-lg font-bold">{item.success}</h4>

              <p className="text-[9px] md:text-sm text-gray-500">{item.country}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

const countries = [
  {
    country: "Canada",
    success: "15+",
    color: "bg-red-500",
    position: "top-[18%] left-[23%]",
  },
  {
    country: "USA",
    success: "25+",
    color: "bg-blue-500",
    position: "top-[28%] left-[20%]",
  },
  {
    country: "Brazil",
    success: "10+",
    color: "bg-violet-500",
    position: "top-[72%] left-[30%]",
  },
  {
    country: "UK",
    success: "30+",
    color: "bg-green-500",
    position: "top-[20%] left-[58%]",
  },
  {
    country: "Germany",
    success: "20+",
    color: "bg-sky-500",
    position: "top-[42%] left-[60%]",
  },
  {
    country: "Italy",
    success: "12+",
    color: "bg-orange-500",
    position: "top-[55%] left-[59%]",
  },
  {
    country: "Romania",
    success: "12+",
    color: "bg-indigo-500",
    position: "top-[51%] left-[64%]",
  },
  {
    country: "France",
    success: "20+",
    color: "bg-red-500",
    position: "top-[47%] left-[52%]",
  },
  {
    country: "Spain",
    success: "12+",
    color: "bg-green-500",
    position: "top-[57%] left-[53%]",
  },
  {
    country: "Portugal",
    success: "13+",
    color: "bg-red-500",
    position: "top-[67%] left-[56%]",
  },
  {
    country: "Germany",
    success: "20+",
    color: "bg-sky-500",
    position: "top-[42%] left-[60%]",
  },
  {
    country: "UAE",
    success: "35+",
    color: "bg-orange-500",
    position: "top-[30%] left-[83%]",
  },
  {
    country: "Singapore",
    success: "15+",
    color: "bg-cyan-500",
    position: "top-[73%] left-[90%]",
  },
  {
    country: "Australia",
    success: "50+",
    color: "bg-pink-500",
    position: "top-[85%] left-[95%]",
  },
];

function SuccessStories() {
  return (
    <section id="stories" className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Global Footprint"
          title="Success, plotted across the map."
          description="Live counts of clients we've placed in each destination. Hover any pin to see the number."
        />

        {/* <div className="relative mx-auto mt-16 aspect-[16/9] w-full max-w-8xl rounded-3xl border border-border   p-4 bg-[#c5d0dd] shadow-soft md:p-10"> */}
        <div className="relative mx-auto mt-16 w-full max-w-8xl rounded-3xl border border-border bg-[#c5d0dd] p-4 shadow-soft aspect-[4/5] lg:aspect-[16/9] md:p-10">
          <WorldMap />
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { k: "20+", v: "Countries" },
            { k: "5,000+", v: "Placed clients" },
            { k: "98%", v: "Visa success" },
            { k: "24/7", v: "Global support" },
          ].map((s) => (
            <div
              key={s.v}
              className="rounded-2xl border border-border bg-card p-5 text-center shadow-soft"
            >
              <p className="font-display text-2xl font-bold text-primary md:text-3xl">{s.k}</p>
              <p className="mt-1 text-xs text-muted-foreground md:text-sm">{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */

const PROCESS = [
  { t: "Free Consultation", d: "A 30-minute discovery call to understand your goals." },
  { t: "Eligibility Assessment", d: "Points, category, and country-fit analysis." },
  { t: "Document Preparation", d: "Guided checklists, drafting, and legalization." },
  { t: "Application Submission", d: "Filing with embassies, employers, or portals." },
  { t: "Visa Processing", d: "Follow-through and interview coaching." },
  { t: "Approval", d: "Decision review and next-step briefing." },
  { t: "Departure", d: "Tickets, insurance, and pre-departure orientation." },
  { t: "Post Arrival Support", d: "Settlement, banking, and community access." },
];

function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="How It Works"
          title="A clear path — every step accounted for."
          description="No opaque handoffs. You always know which stage you're in, what happens next, and who owns it."
        />
        <ol className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <li
              key={p.t}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">{p.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Why choose us ---------- */

const WHY = [
  {
    icon: ShieldCheck,
    t: "Government Approved",
    d: "Fully licensed for immigration & overseas recruitment.",
  },
  { icon: Wallet, t: "Transparent Pricing", d: "Fixed fees, itemized quotes — no hidden charges." },
  { icon: UserCheck, t: "Experienced Consultants", d: "Advisors with 10+ years of case success." },
  { icon: Clock, t: "Fast Processing", d: "Structured pipelines that minimize delays." },
  { icon: BadgeCheck, t: "No Hidden Fees", d: "Every cost disclosed before you sign." },
  { icon: Briefcase, t: "Dedicated Case Manager", d: "One point of contact, start to finish." },
  { icon: Headphones, t: "24/7 Support", d: "Around-the-clock help in your time zone." },
  { icon: LifeBuoy, t: "Post-arrival Care", d: "Support that doesn't end at the airport." },
];

function WhyUs() {
  return (
    <section className="bg-primary py-24 text-primary-foreground md:py-32">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1 text-xs font-medium text-primary-foreground/80">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Why choose IASBL
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            The difference is in the details.
          </h2>
          <p className="mt-4 text-base text-primary-foreground/75 md:text-lg">
            Immigration is complex. Our operating model removes friction so you can focus on what
            comes next.
          </p>
        </div>
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <div
              key={w.t}
              className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/20 text-gold">
                <w.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-semibold">{w.t}</h3>
              <p className="mt-1.5 text-sm text-primary-foreground/70">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Stories ---------- */

const reviews = [
  {
    name: "Aarav Sharma",
    dest: "Toronto, Canada",
    quote:
      "From my first eligibility call to landing in Toronto, every stage was mapped out. I never felt lost — a rare feeling in immigration.",
    rating: 5,
  },
  {
    name: "Fatima Noor",
    dest: "Berlin, Germany",
    quote:
      "The Blue Card process felt intimidating until IASBL handled the paperwork. Job offer to visa stamp in eleven weeks.",
    rating: 5,
  },
  {
    name: "James O'Connor",
    dest: "Sydney, Australia",
    quote:
      "They pushed me toward the right visa subclass — one I didn't even know existed. That single insight changed my timeline entirely.",
    rating: 5,
  },
];

function Reviews() {
  return (
    <section id="reviews" className="bg-secondary/60 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Client Says"
          title="Real journeys. Real approvals."
          description="A handful of the 5,000+ clients we've placed in new countries and new careers."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {reviews.map((s) => (
            <figure
              key={s.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft"
            >
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: s.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                "{s.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft font-display font-semibold text-primary">
                  {s.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{s.name}</p>
                  <p className="text-xs text-muted-foreground">→ {s.dest}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

const FAQS = [
  {
    q: "How long does a typical visa application take?",
    a: "It depends on the country and visa category. Skilled worker programs typically take 8–16 weeks; student visas 4–8 weeks. During your consultation we'll give you a realistic timeline based on current embassy processing.",
  },
  {
    q: "Are your fees transparent?",
    a: "Yes. You receive an itemized quote before signing. Government fees, third-party costs, and our professional fees are listed separately with no hidden charges.",
  },
  {
    q: "Do you guarantee a visa?",
    a: "No licensed agency can legally guarantee a visa — the decision belongs to the embassy. What we guarantee is a compliant, well-documented file and honest advice about your chances.",
  },
  {
    q: "What if my application is refused?",
    a: "We review the refusal reason and advise on appeal, reapplication, or an alternative route. Many of our approvals come after another agency's refusal.",
  },
  {
    q: "Do you help after arrival?",
    a: "Yes. Airport pickup, temporary accommodation, SIM cards, bank accounts, and community introductions — all included in our end-to-end packages.",
  },
];

function FAQ() {
  return (
    <section id="faq" className="bg-secondary/60 py-24 md:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeader
          align="left"
          eyebrow="FAQ"
          title="Answers before you ask."
          description="If your question isn't here, our advisors reply within one business day."
        />
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={"item-" + i} className="border-b border-border">
              <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-border shadow-soft">
          <iframe
            title="IASBL head office"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d912.5356255589705!2d90.42297269919737!3d23.813531199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c71ddb93ac07%3A0xb063436d05b297d9!2sAsia%20Tours%20and%20Travels!5e0!3m2!1sen!2sbd!4v1783334349866!5m2!1sen!2sbd"
            loading="lazy"
            className="h-full w-full border-0 rounded-3xl"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div>
          <SectionHeader align="left" eyebrow="Contact" title="Meet us — in person or online." />
          <dl className="mt-8 grid gap-4">
            {[
              { icon: MapPin, k: "Head Office", v: "Level 2, Jamuna Future Park, Dhaka" },
              { icon: MessageCircle, k: "WhatsApp", v: "+880 1* *** ****" },
              { icon: Mail, k: "Email", v: "hello@iasbl.com" },
              { icon: Phone, k: "Phone", v: "+880 1* *** ****" },
              { icon: Clock, k: "Working Hours", v: "Sat-Thu · 9:00 am – 08:00 pm" },
            ].map((c) => (
              <div
                key={c.k}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <c.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.k}
                  </dt>
                  <dd className="mt-0.5 truncate text-sm font-medium text-foreground">{c.v}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  const cols = [
    { h: "Quick Links", items: ["Home", "About", "Services", "Contact"] },
    { h: "Services", items: ["Work Visa", "Student Visa", "Business Visa", "Recruitment"] },
    { h: "Countries", items: ["Canada", "Australia", "Germany", "UAE"] },
    { h: "Resources", items: ["Gallery", "Success Stories", "Privacy", "Terms"] },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              IASBL is a one-stop immigration and overseas recruitment agency serving skilled
              workers, students, families and enterprises worldwide.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscribed. Welcome aboard.");
              }}
              className="mt-6 flex max-w-md gap-2"
            >
              <Input type="email" required placeholder="Your email" className="rounded-full" />
              <Button type="submit" className="rounded-full bg-primary hover:bg-primary/90">
                Subscribe
              </Button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.h}>
                <h4 className="font-display text-sm font-semibold text-foreground">{c.h}</h4>
                <ul className="mt-4 space-y-2.5">
                  {c.items.map((i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} IASBL. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary">
              Privacy
            </a>
            <a href="#" className="hover:text-primary">
              Terms
            </a>
            <a href="#" className="hover:text-primary">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Floating WhatsApp ---------- */

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971550000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-cta text-cta-foreground shadow-elevated transition-transform hover:-translate-y-0.5 md:h-16 md:w-16"
    >
      <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />
      <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-cta/40" />
    </a>
  );
}

/* ---------- Page ---------- */

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <SuccessStories />
        <Process />
        <WhyUs />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

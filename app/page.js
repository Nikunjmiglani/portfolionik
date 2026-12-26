'use client';

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import GitHubCalendar from "react-github-calendar";
import { FaExternalLinkAlt, FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  SiBuymeacoffee, SiNextdotjs, SiReact, SiNodedotjs, SiMongodb, SiPython, SiGit,
  SiLinux, SiTailwindcss, SiTypescript, SiJavascript, SiPostgresql, SiKalilinux,
  SiWireshark, SiPandas, SiScikitlearn, SiFastapi,
} from "react-icons/si";

const EMAIL = "niikkunjmiglani@gmail.com";
const RESUME = "/Cyber_resume_nikunj-2.pdf";
const GH = "https://github.com/Nikunjmiglani";

const projects = [
  { title: "VulneraScan", tag: "Security", tech: "Next.js · FastAPI · Python · Groq AI", img: "/vuln_scan.jpg", repo: `${GH}/advanced-vulnerability-scanner`,
    desc: "Web vulnerability scanner with Nmap integration, CVE mapping, risk scoring and PDF reports." },
  { title: "Home SOC Lab", tag: "Security", tech: "Wazuh · Python · MITRE ATT&CK", img: "/image.png", repo: `${GH}/home-soc-lab`,
    desc: "Wazuh SIEM lab with custom rules for SSH brute-force and privilege escalation, plus a Python alert enrichment pipeline." },
  { title: "Quizzkr", tag: "Development", tech: "Next.js · Prisma · NeonDB · NextAuth", img: "/quizzkr.png", live: "https://quizzkr.vercel.app", repo: `${GH}/quizz`,
    desc: "Online exam platform with role-based access, timers, tab-switch detection and suspicious-activity logging." },
  { title: "AI Risk Manager", tag: "Data & ML", tech: "Python · scikit-learn · NetworkX · FastAPI · Next.js", repo: `${GH}/risk-manager`,
    desc: "Explainable payment fraud system built for the Razorpay Buildathon, combining ML, rules and fraud-ring detection to pass, verify, hold or block transactions." },
  { title: "FraudGuard", tag: "Data & ML", tech: "Python · XGBoost · MLflow · FastAPI", repo: `${GH}/fraudgaurd`,
    desc: "Fraud detection pipeline over 283K+ transactions, with experiment tracking, a Dockerised API and CI." },
  { title: "FinSight", tag: "Data & ML", tech: "PostgreSQL · SQL · Power BI", repo: `${GH}/finsight`,
    desc: "Retail analytics on 10,194 transactions: cleaned data, reusable SQL views and interactive Power BI dashboards." },
  { title: "HireVexa Consultancy", tag: "Freelance", tech: "Next.js · Prisma · PostgreSQL · Razorpay", img: "/hirevexa.png", live: "https://hirevexaconsultancy.in",
    desc: "Placement and learning platform for a paying client, with role-based dashboards, payments and email." },
  { title: "Miggla Website", tag: "Freelance", tech: "Next.js · Sanity CMS · Tailwind", img: "/Miggla.png", live: "https://miggla.vercel.app/",
    desc: "Interior design website where the client updates the portfolio through a CMS." },
  { title: "AyuTrace", tag: "Blockchain", tech: "Next.js · Solidity · Ethers.js · MongoDB", img: "/AyuTrace.png", live: "https://ethicons.vercel.app", repo: `${GH}/ethicons`,
    desc: "Blockchain traceability system that tracks products from origin to end user." },
];

const tagStyles = {
  "Security": "bg-red-50 text-red-700 border-red-200",
  "Development": "bg-sky-50 text-sky-700 border-sky-200",
  "Data & ML": "bg-violet-50 text-violet-700 border-violet-200",
  "Freelance": "bg-orange-50 text-orange-700 border-orange-200",
  "Blockchain": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const tools = [
  ["Kali Linux", SiKalilinux, "#2563eb"], ["Wireshark", SiWireshark, "#1679a7"], ["Linux", SiLinux, "#444"],
  ["Python", SiPython, "#2563eb"], ["Next.js", SiNextdotjs, "#111"], ["React", SiReact, "#0ea5e9"],
  ["TypeScript", SiTypescript, "#3178C6"], ["JavaScript", SiJavascript, "#ca8a04"], ["Node.js", SiNodedotjs, "#16a34a"],
  ["FastAPI", SiFastapi, "#059669"], ["Tailwind CSS", SiTailwindcss, "#06b6d4"], ["PostgreSQL", SiPostgresql, "#336791"],
  ["MongoDB", SiMongodb, "#16a34a"], ["Pandas", SiPandas, "#150458"], ["scikit-learn", SiScikitlearn, "#f7931e"],
  ["Git", SiGit, "#e05d44"],
];

const stats = [
  ["3+", "Years coding"], ["20+", "Projects built"],
  ["4", "Live products featured"], ["283K+", "Transactions analysed"],
];

const strengths = [
  ["Security", "Vulnerability assessment, SIEM, networking"],
  ["Development", "Full-stack apps with Next.js and FastAPI"],
  ["Data analysis", "SQL, Power BI, Pandas, machine learning"],
];

const nav = [["#about", "About"], ["#projects", "Work"], ["#contact", "Contact"]];

const socials = [
  ["GitHub", GH, FaGithub],
  ["LinkedIn", "https://www.linkedin.com/in/nikunjmiglani/", FaLinkedinIn],
  ["Instagram", "https://www.instagram.com/niikkunj_/", FaInstagram],
  ["X", "https://x.com/NikunjMiglani28", FaXTwitter],
  ["Buy me a coffee", "https://coff.ee/nikunjmiglani", SiBuymeacoffee],
];

const btn = "font-mono text-[11px] tracking-[0.18em] uppercase px-5 py-3 border transition-all active:scale-95";
const primary = `${btn} bg-orange-600 text-white border-orange-600 hover:bg-transparent hover:text-orange-600`;
const ghost = `${btn} text-stone-800 border-stone-400 hover:bg-stone-800 hover:text-white`;
const wrap = "max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 py-20 sm:py-28";
const twoCol = `${wrap} grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-28`;
const reveal = "opacity-0 translate-y-6";
const field = "bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-[12px] outline-none focus:border-orange-400";
const iconBtn = "w-8 h-8 flex items-center justify-center border border-stone-200 text-stone-500 hover:border-orange-400 hover:text-orange-500";
const h2 = "font-serif font-light text-stone-800 leading-tight mb-6";
const h2Size = { fontSize: "clamp(2rem,5vw,3.6rem)" };
const para = "font-mono text-[13px] text-stone-500 leading-loose mb-5";

function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.remove("opacity-0", "translate-y-6");
      obs.unobserve(e.target);
    }), { threshold: 0.06 });
    document.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useTypewriter(text, speed = 55) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count >= text.length) return;
    const t = setTimeout(() => setCount(count + 1), count ? speed : 700);
    return () => clearTimeout(t);
  }, [count, text, speed]);
  return { displayed: text.slice(0, count), done: count >= text.length };
}

function ProjectCard({ project: p }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    if (window.matchMedia("(max-width: 768px), (prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 8,
      y: ((e.clientX - r.left) / r.width - 0.5) * 8,
    });
  };

  return (
    <div ref={ref} data-reveal onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className={`${reveal} bg-white border border-stone-200 overflow-hidden group hover:border-stone-400 hover:shadow-[6px_6px_0_#e7e5e4]`}
      style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
      <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-100">
        {p.img ? (
          <Image src={p.img} alt={p.title} fill sizes="(max-width: 640px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="h-full flex items-center justify-center font-serif italic text-4xl text-stone-400">{p.title}</div>
        )}
        <span className={`absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase font-mono px-2 py-1 border ${tagStyles[p.tag]}`}>{p.tag}</span>
      </div>
      <div className="p-5">
        <div className="flex justify-between gap-2 mb-1">
          <h3 className="font-serif text-xl text-stone-800">{p.title}</h3>
          <div className="flex gap-1.5 shrink-0">
            {[[p.live, FaExternalLinkAlt, "live site"], [p.repo, FaGithub, "GitHub repo"]].map(([href, Icon, label]) => href && (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title} ${label}`} className={iconBtn}>
                <Icon size={11} />
              </a>
            ))}
          </div>
        </div>
        <p className="text-[10px] tracking-widest text-orange-600 font-mono mb-2.5 uppercase">{p.tech}</p>
        <p className="text-[13px] text-stone-500 leading-relaxed">{p.desc}</p>
      </div>
    </div>
  );
}

export default function Home() {
  useScrollReveal();
  const { displayed, done } = useTypewriter("Cybersecurity · Development · Data Analysis");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Mono:wght@300;400;500&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif !important; }
        .font-mono, body { font-family: 'DM Mono', monospace !important; }
        html { scroll-behavior: smooth; }
        .dot-grid { background-image: radial-gradient(circle, #c4622d12 1px, transparent 1px); background-size: 28px 28px; }
        [data-reveal] { transition: opacity .7s, translate .7s, transform .15s, box-shadow .3s; }
        @keyframes marquee { to { transform: translateX(-50%) } }
        .marquee { animation: marquee 32s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .marquee { animation: none; }
          [data-reveal] { opacity: 1 !important; translate: none !important; }
        }
      `}</style>

      <div className="bg-[#faf8f4] text-stone-800 min-h-screen overflow-x-hidden dot-grid">
        <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-4 sm:px-14 py-4 border-b border-stone-200 bg-[#faf8f4]/90 backdrop-blur-md">
          <a href="#" className="font-serif text-xl">Nikunj<span className="text-orange-600">.</span></a>
          <div className="hidden md:flex items-center gap-8">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="text-stone-500 text-[11px] tracking-[0.2em] uppercase font-mono hover:text-orange-600">{label}</a>
            ))}
            <a href={RESUME} download className={ghost}>Get Resume</a>
          </div>
          <button className="md:hidden text-2xl px-2" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? "×" : "≡"}
          </button>
        </nav>

        {open && (
          <div className="fixed inset-0 z-40 bg-[#faf8f4] flex flex-col justify-center items-center gap-8">
            {nav.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="font-serif text-4xl">{label}</a>
            ))}
            <a href={RESUME} download onClick={() => setOpen(false)} className={ghost}>Get Resume</a>
          </div>
        )}

        <section className="min-h-screen flex flex-col justify-center px-4 sm:px-14 pt-28 pb-16">
          <p className="text-orange-600 text-[11px] tracking-[0.25em] uppercase font-mono mb-6">Open to internships · 2027</p>
          <h1 className="font-serif font-light leading-[0.88]" style={{ fontSize: "clamp(4rem,15vw,12rem)" }}>
            Nikunj<span className="block text-orange-600 italic">Miglani</span>
          </h1>
          <div className="my-8 h-px bg-gradient-to-r from-stone-400 to-transparent" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <p className="font-mono text-[13px] text-stone-500">{displayed}{!done && <span className="text-orange-500">|</span>}</p>
            <div className="flex gap-3">
              <a href="#contact" className={primary}>Get In Touch</a>
              <a href="#projects" className={ghost}>View Work</a>
            </div>
          </div>
        </section>

        <section id="about" className={twoCol}>
          <div data-reveal className={reveal}>
            <h2 className={h2} style={h2Size}>Security first,<br /><em className="text-orange-600">with code and data.</em></h2>
            <p className={para}>I&apos;m a 3rd year Computer Science (Cyber Security) student at SRM University, from Delhi. Security is what I most want to work in: vulnerability assessment, monitoring and networking.</p>
            <p className={para}>I also build and ship full-stack products for clients, and work with data using SQL, Python and Power BI. Knowing how systems are built and what their data says makes me better at protecting them.</p>
            <p className={para}>Away from the terminal: finance books, good music, or a walk outside.</p>
            <div className="flex gap-3 flex-wrap">
              <a href={RESUME} download className={primary}>Download Resume</a>
              <a href={`mailto:${EMAIL}`} className={ghost}>Email Me</a>
            </div>
          </div>
          <div data-reveal className={reveal}>
            <div className="w-20 h-20 rounded-full border-2 border-stone-300 overflow-hidden relative mb-8">
              <Image src="/Nikunj.jpg" fill sizes="80px" alt="Nikunj" className="object-cover" />
            </div>
            {strengths.map(([title, text]) => (
              <div key={title} className="border-t border-stone-200 py-4">
                <h3 className="font-serif text-2xl">{title}</h3>
                <p className="font-mono text-[12px] text-stone-500">{text}</p>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-px bg-stone-200 border border-stone-200 mt-6">
              {stats.map(([num, label]) => (
                <div key={label} className="bg-[#faf8f4] p-5">
                  <div className="font-serif text-3xl text-orange-600">{num}</div>
                  <div className="font-mono text-[10px] tracking-[0.15em] text-stone-500 uppercase">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-stone-200 bg-stone-50 py-8 overflow-hidden" aria-label="Tools and stack">
          <div className="flex w-max marquee">
            {[...tools, ...tools].map(([name, Icon, color], i) => (
              <div key={i} className="flex items-center gap-2.5 mr-2 bg-white border border-stone-200 px-4 py-2.5 font-mono text-[12px] whitespace-nowrap">
                <Icon color={color} />{name}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className={wrap}>
          <h2 className={h2} style={h2Size}>Selected Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
          </div>
        </section>

        <section className="border-t border-stone-200 bg-stone-50">
          <div className={wrap}>
            <h2 className={h2} style={h2Size}>GitHub Contributions</h2>
            <div className="bg-white border border-stone-200 p-4 sm:p-8 overflow-x-auto">
              <GitHubCalendar username="Nikunjmiglani" blockSize={11} blockMargin={4} fontSize={12} colorScheme="light"
                theme={{ light: ["#f5f0ea", "#fcd9b8", "#f4a464", "#e07230", "#c4622d"] }} />
            </div>
          </div>
        </section>

        <footer id="contact" className="border-t border-stone-200">
          <div className={twoCol}>
            <div data-reveal className={reveal}>
              <h2 className={h2} style={h2Size}>Let&apos;s build<br /><em className="text-orange-600">something.</em></h2>
              <p className={para}>
                Open to security, development and data analyst internships. Write to{" "}
                <a href={`mailto:${EMAIL}`} className="underline underline-offset-4 break-all">{EMAIL}</a>
              </p>
              <div className="flex gap-2 flex-wrap mb-8">
                {socials.map(([label, href, Icon]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={iconBtn}><Icon size={14} /></a>
                ))}
              </div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone-400 uppercase">© 2026 Nikunj Miglani</p>
            </div>
            <form data-reveal className={`${reveal} flex flex-col gap-3`} action="https://formspree.io/f/mgvynjpo" method="POST">
              <input name="fullName" placeholder="Full name" required className={field} />
              <input name="phone" type="tel" placeholder="Phone (optional)" className={field} />
              <input name="email" type="email" placeholder="Email" required className={field} />
              <textarea name="message" placeholder="Message" rows={5} required className={`${field} resize-none`} />
              <input name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
              <button type="submit" className={primary}>Send Message</button>
            </form>
          </div>
        </footer>
      </div>
    </>
  );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Moon, Sun, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { createSymbioteTransition } from "@/lib/symbiote-transition.mjs";

const sections = ["Home", "Experience", "Certifications", "Projects", "Open source", "Skills", "Contact"];
const anchor = (name: string) => name.toLowerCase().replace(" ", "-");

function ThemeSwitch() {
  const { setTheme } = useTheme();
  const setter = useRef(setTheme);
  useEffect(() => { setter.current = setTheme; }, [setTheme]);
  const effect = useRef<ReturnType<typeof createSymbioteTransition> | null>(null);
  useEffect(() => {
    const fx = createSymbioteTransition({ setTheme: (theme: string) => setter.current(theme), duration: 1050 });
    effect.current = fx;
    return () => { fx.destroy(); effect.current = null; };
  }, []);
  return (
    <button className="switch" aria-label="Toggle light and dark mode"
      onClick={event => effect.current?.toggle(event.currentTarget)}>
      <Sun size={17} /><Moon size={16} />
    </button>
  );
}

export default function HeaderNavigation() {
  const path = usePathname();
  const [active, setActive] = useState("home");
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {timeZone: "Asia/Kolkata", hour:"2-digit", minute:"2-digit"});
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 10000);
    function track() {
      const current = sections.map(anchor).filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 145);
      setActive(window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3 ? "contact" : current.at(-1) ?? "home");
    }
    track();
    window.addEventListener("scroll", track, {passive:true});
    return () => { clearInterval(timer); window.removeEventListener("scroll", track); };
  }, [path]);
  return <>
    <aside className="rail">
      <Link className="monogram" href="/" aria-label="Shivam Soni home">SS</Link>
      <nav aria-label="Portfolio">
        {sections.map(name => <Link key={name} href={"/#" + anchor(name)}
          aria-current={path === "/" && active === anchor(name) ? "location" : undefined}>{name}</Link>)}
        <Link href="/proof-of-work/" aria-current={path !== "/" ? "page" : undefined}>Proof of work <ArrowUpRight size={14}/></Link>
      </nav>
      <div className="reach">
        <span>Get in touch</span>
        <a href="mailto:shivamsoni01118@gmail.com"><Mail size={14}/>shivamsoni01118@gmail.com</a>
        <div>
          <a href="https://github.com/ShivamSoni20"><FaGithub/>GitHub</a>
          <a href="https://www.linkedin.com/in/shivamsoni28/"><FaLinkedin color="#1674b8"/>LinkedIn</a>
          <a href="https://x.com/shivam_soni18" aria-label="X"><FaXTwitter/></a>
        </div>
      </div>
    </aside>
    <aside className="utility">
      <ThemeSwitch/>
      <div><MapPin size={14}/> Indore, India</div>
      <time>{time} IST</time>
    </aside>
  </>;
}

import { useEffect, useRef, useState } from "react";
import logo from "@/assets/sextacy-logo.png";

// Load Clash Display font (scoped to landing only)
const clashLink = document.createElement("link");
clashLink.rel = "stylesheet";
clashLink.href = "https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap";
if (!document.querySelector(`link[href="${clashLink.href}"]`)) {
  document.head.appendChild(clashLink);
}

const clashFont = "'Clash Display', 'Inter', sans-serif";

const LANDING_IMAGEKIT_BASE = "https://ik.imagekit.io/sextacy/landing/";

const getLandingImage = (filename: string, transform = "w-1200,q-70,f-auto") =>
  `${LANDING_IMAGEKIT_BASE}${filename}?tr=${transform}`;

const events2 = "https://ik.imagekit.io/sextacy/landing/MATRIMONIO.jpg";
const eventPoster = "https://ik.imagekit.io/sextacy/landing/sextacy_22.12_xceed.png";
const ticketUrl = "https://xceed.me/en/torino/event/sextacy-pres-dante-tuesday-one-torino/256260/channel/one-torino-2";
const community1 = getLandingImage("community1.jpg", "w-1200,q-70,f-auto");
const playlist1 = getLandingImage("playlist1.jpg", "w-1200,q-70,f-auto");
const label2 = getLandingImage("label2.jpg", "w-800,q-70,f-auto");

const Section = ({
  id,
  title,
  description,
  image,
  cta,
  link,
  reverse = false,
  imageClass = "",
  featuredEvent = false,
}: {
  id: string;
  title: string;
  description: string;
  image: string;
  cta: string;
  link?: string;
  reverse?: boolean;
  imageClass?: string;
  featuredEvent?: boolean;
}) => (
  <section
    id={id}
    data-a
    className={`opacity-0 translate-y-8 transition-all duration-[1s] ease-out flex flex-col ${
      reverse ? "md:flex-row-reverse" : "md:flex-row"
    } items-center gap-8 md:gap-16 px-6 md:px-16 lg:px-24 ${featuredEvent ? "py-12 md:py-24" : "min-h-screen py-24 md:py-0"}`}
  >
    <div className="w-full md:w-1/2 flex flex-col justify-center">
      <h2 className={`${featuredEvent ? "text-3xl md:text-5xl lg:text-6xl tracking-[0.10em] leading-[1.05]" : "text-4xl md:text-6xl lg:text-7xl tracking-[0.18em] leading-[0.9]"} font-semibold uppercase mb-5`} style={{ fontFamily: clashFont }}>
        {title}
      </h2>
      <p className="text-sm md:text-base tracking-[0.2em] text-white/40 mb-8 max-w-sm">
        {description}
      </p>
      <div>
        <a
          href={link || "#"}
          onClick={link ? undefined : (e) => e.preventDefault()}
          target={link?.startsWith("http") ? "_blank" : undefined}
          rel={link?.startsWith("http") ? "noopener noreferrer" : undefined}
          className="inline-block text-xs tracking-[0.3em] uppercase border border-white/20 px-8 py-3 text-white/60 hover:text-white hover:border-white/60 transition-all duration-500 font-medium"
          style={{ fontFamily: clashFont }}
        >
          {cta}
        </a>
      </div>
    </div>
    <div className="w-full md:w-1/2">
      <img
        src={image}
        alt={title}
        className={`w-full h-[50vh] md:h-[70vh] object-cover rounded-sm opacity-80 ${imageClass}`}
      />
    </div>
  </section>
);

const Landing = () => {
  const ref = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { label: "Events", id: "events-section" },
    { label: "Merch", id: "merch-section" },
    { label: "Community", id: "community-section" },
    { label: "Playlist", id: "playlist-section" },
    { label: "Sextacy Records", id: "records-section" },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll("[data-a]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToContent = () => {
    document.getElementById("landing-sections")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      ref={ref}
      className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-white/20"
      style={{ fontFamily: "'Clash Display', 'Inter', sans-serif" }}
    >
      {/* ─── HERO ─── */}
      <section className="relative h-screen h-[100svh] flex items-center justify-center overflow-hidden">
        <img
          src={events2}
          alt=""
          className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-auto object-contain [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] md:inset-0 md:translate-y-0 md:h-full md:object-cover md:[mask-image:none]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none" />

        <header ref={headerRef} className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-5 md:px-12 md:pt-8">
          <a href="/" aria-label="Sextacy home" className="inline-flex items-center min-h-[44px]">
            <img src={logo} alt="Sextacy" className="w-[110px] md:w-[145px] h-auto brightness-0 invert" />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="landing-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] text-white hover:text-white/70 transition-colors"
          >
            <span aria-hidden="true" className="block h-[1.5px] w-6 bg-current" />
            <span aria-hidden="true" className="block h-[1.5px] w-6 bg-current" />
            <span aria-hidden="true" className="block h-[1.5px] w-6 bg-current" />
          </button>
          {menuOpen && (
            <nav id="landing-menu" aria-label="Main navigation" className="absolute right-6 top-full mt-2 w-[min(260px,calc(100vw-3rem))] border border-white/15 bg-black/95 backdrop-blur-md px-5 py-3 md:right-12">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setMenuOpen(false);
                    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block py-3 text-xs tracking-[0.18em] uppercase text-white/80 hover:text-white focus-visible:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </header>

        <div className="relative z-10 flex h-full w-full flex-col items-center text-center px-6 md:h-auto md:w-auto md:justify-center md:translate-y-14">
          <div className="absolute inset-x-0 bottom-[calc(50%_+_min(33.35vw,32svh)_-_0.25rem)] flex flex-col items-center md:static">
            <div data-a className="opacity-0 translate-y-8 transition-all duration-[1.2s] ease-out mb-2 md:mb-4">
              <img
                src={logo}
                alt="SEXTACY"
                className="w-[65vw] md:w-[40vw] lg:w-[30vw] brightness-0 invert"
              />
            </div>
            <p
              data-a
              className="opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-300 text-white/65 md:text-white/50 text-xs md:text-sm tracking-[0.4em] uppercase font-medium"
              style={{ fontFamily: clashFont }}
            >
              Respect the music.
            </p>
          </div>
          <button
            data-a
            onClick={scrollToContent}
            className="absolute top-[calc(50%_+_min(33.35vw,32svh)_-_0.5rem)] md:static md:mt-[9rem] opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-500 border border-white/30 px-10 py-4 text-xs tracking-[0.3em] uppercase text-white/70 hover:text-white hover:border-white hover:bg-white/5 transition-colors duration-500 font-medium"
            style={{ fontFamily: clashFont }}
          >
            Explore now
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* ─── SECTIONS ─── */}
      <div id="landing-sections" className="space-y-8">
        <Section
          id="events-section"
          title="SEXTACY ONE / TUE 22ND DEC"
          description="One Le Box. Special guest Dante (Lost Boys). Free entry till 00:30."
          image={eventPoster}
          imageClass="!object-contain !h-auto md:!h-auto !opacity-100"
          featuredEvent
          cta="Get tickets"
          link={ticketUrl}
        />
        <Section
          id="merch-section"
          title="Merch"
          description="The collection."
          image={events2}
          imageClass="!object-contain !h-auto md:!h-auto"
          cta="View collection"
          link="/merch"
          reverse
        />
        <Section
          id="community-section"
          title="Community"
          description="Join the movement."
          image={community1}
          cta="Join WhatsApp"
          link="https://chat.whatsapp.com/LZc7UYX11WCH8GGeEa6pYS"
        />
        <Section
          id="playlist-section"
          title="Playlist"
          description="Listen to the sound."
          image={playlist1}
          cta="Open Spotify"
          link="https://open.spotify.com/playlist/3OEVaCS4RF6VJmto6PD64l?si=7f872c580c4a48a2"
          reverse
        />
        <Section
          id="records-section"
          title="Sextacy Records"
          description="Explore the label."
          image={label2}
          cta="Explore"
          link="https://www.instagram.com/sextacyrecords?igsh=MXB0ZGJ1eGxvOXdvMw=="
          imageClass="object-contain bg-black"
        />
      </div>

      {/* Bottom spacing */}
      <div className="h-[10vh]" />
    </div>
  );
};

export default Landing;

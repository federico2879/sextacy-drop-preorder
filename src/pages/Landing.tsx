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
const condensedLink = document.createElement("link");
condensedLink.rel = "stylesheet";
condensedLink.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,700&display=swap";
if (!document.querySelector(`link[href="${condensedLink.href}"]`)) {
  document.head.appendChild(condensedLink);
}

const LANDING_IMAGEKIT_BASE = "https://ik.imagekit.io/sextacy/landing/";

const getLandingImage = (filename: string, transform = "w-1200,q-70,f-auto") =>
  `${LANDING_IMAGEKIT_BASE}${filename}?tr=${transform}`;

const events2 = "https://ik.imagekit.io/sextacy/landing/MATRIMONIO.jpg";
const merchDrop = getLandingImage("VIRGI.jpg", "w-1200,q-70,f-auto");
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
  featuredMerch = false,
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
  featuredMerch?: boolean;
}) => (
  <section
    id={id}
    data-a
    className={`opacity-0 translate-y-8 transition-all duration-[1s] ease-out ${
      featuredEvent
        ? "relative md:flex md:flex-row md:items-center md:gap-16 md:px-16 lg:px-24 md:pt-24 md:pb-10"
        : featuredMerch
          ? "flex flex-col md:flex-row-reverse items-center gap-5 md:gap-12 px-[5vw] md:px-16 lg:px-24 pt-6 pb-8 md:py-12 border-t border-white/15 !mt-0"
          : "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-[4vw] md:gap-12 px-[5vw] md:px-16 lg:px-24 py-6 md:py-10 border-t border-white/15 !mt-0"
    }`}
  >
    {featuredEvent && (
      <div className="relative min-h-[44vw] border-t border-white/15 overflow-hidden md:hidden bg-black">
        {/* Crop only the red upper margin of the original artwork for the compact event card. */}
        <div className="absolute inset-y-0 right-0 w-[58vw] overflow-hidden">
          <img
            src={image}
            alt="Sextacy One – Tuesday 22nd December, special guest Dante from Lost Boys, free entry until 00:30"
            className="absolute max-w-none w-[65vw] right-[-6vw] top-[-27vw]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,black,transparent_22%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(166,0,0,0.4),transparent_65%)] mix-blend-screen pointer-events-none" />
        </div>
        <div className="relative z-10 flex min-h-[44vw] w-[51vw] flex-col items-start justify-start pl-[5vw] pt-[4.6vw] pb-[4vw]">
          <p className="flex items-center gap-[1.4vw] text-[2.4vw] leading-none tracking-[0.3em] uppercase italic text-white/90">
            <span className="text-[#e90011] text-[4vw] not-italic leading-none" aria-hidden="true">✦</span>
            Next event
          </p>
          <h2 className="mt-[2.1vw] whitespace-nowrap text-[9.4vw] font-bold italic leading-[0.91] tracking-[-0.025em] uppercase" style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', Impact, 'Liberation Sans Narrow', sans-serif", transform: "scaleX(0.74)", transformOrigin: "left center" }}>
            SEXTACY ONE
          </h2>
          <p className="mt-[2.3vw] whitespace-nowrap text-[3.3vw] font-normal italic uppercase tracking-[0.32em] leading-tight">
            TUE 22ND DEC
          </p>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[4.6vw] inline-flex h-[7.3vw] min-h-[34px] w-[35vw] items-center justify-center whitespace-nowrap border border-white/90 text-[2.55vw] tracking-[0.24em] uppercase font-medium hover:bg-white hover:text-black transition-colors"
          >
            Get tickets <span className="ml-[1.2vw]" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    )}
    <div className={`${featuredEvent ? "hidden md:flex w-full md:w-1/2" : featuredMerch ? "flex w-full md:w-1/2" : `flex min-w-0 w-full ${reverse ? "md:order-2" : ""}`} flex-col justify-center`}>
      <h2 className={`${featuredEvent ? "text-3xl md:text-5xl lg:text-6xl tracking-[0.10em] leading-[1.05]" : featuredMerch ? "text-[7.4vw] md:text-5xl lg:text-6xl tracking-[0.08em] leading-[1.05]" : "text-[clamp(1.15rem,5.6vw,2rem)] md:text-[clamp(2rem,4vw,3.75rem)] tracking-[0.07em] leading-[1.05]"} font-semibold uppercase ${featuredMerch ? "mb-2 md:mb-4" : featuredEvent ? "mb-5" : "mb-2 md:mb-4"}`} style={{ fontFamily: clashFont }}>
        {title}
      </h2>
      <p className={`${featuredEvent || featuredMerch ? "text-sm md:text-base tracking-[0.2em] text-white/40" : "text-[12px] md:text-base tracking-[0.1em] text-white/65"} max-w-sm ${featuredMerch ? "mb-4 md:mb-6" : featuredEvent ? "mb-8" : "mb-4 md:mb-6"}`}>
        {description}
      </p>
      <div>
        <a
          href={link || "#"}
          onClick={link ? undefined : (e) => e.preventDefault()}
          target={link?.startsWith("http") ? "_blank" : undefined}
          rel={link?.startsWith("http") ? "noopener noreferrer" : undefined}
          className={featuredEvent || featuredMerch ? "inline-block text-xs tracking-[0.3em] uppercase border border-white/20 px-8 py-3 text-white/60 hover:text-white hover:border-white/60 transition-all duration-500 font-medium" : "inline-flex min-h-11 items-center justify-center whitespace-nowrap text-[10px] md:text-xs tracking-[0.13em] md:tracking-[0.24em] uppercase border border-white/60 px-3 md:px-7 py-2.5 text-white/90 hover:bg-white hover:text-black transition-colors font-medium"}
          style={{ fontFamily: clashFont }}
        >
          {cta}
        </a>
      </div>
    </div>
    <div className={`${featuredEvent ? "hidden md:block w-full md:w-1/2" : featuredMerch ? "w-full md:w-1/2" : `w-full min-w-0 ${reverse ? "md:order-1" : ""}`}`}>
      <img
        src={image}
        alt={title}
        loading={featuredEvent || featuredMerch ? "eager" : "lazy"}
        decoding="async"
        className={`${featuredEvent || featuredMerch ? "w-full h-[50vh] md:h-[70vh] object-cover rounded-sm opacity-80" : "block w-full aspect-[4/5] md:aspect-[4/3] md:max-h-[390px] object-cover object-[center_45%] opacity-90"} ${imageClass}`}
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
      <section className="relative h-[133.6vw] md:h-[100svh] flex items-center justify-center overflow-hidden">
        <img
          src={events2}
          alt=""
          className="absolute left-0 top-[35vw] w-full h-[84vw] object-cover object-center [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_79%,transparent)] md:inset-0 md:h-full md:[mask-image:none]"
        />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none" />

        <header ref={headerRef} className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[4.5vw] pt-[2vw] md:px-12 md:pt-8">
          <a href="/" aria-label="Sextacy home" className="inline-flex items-center min-h-[44px]">
            <img src={logo} alt="Sextacy" className="w-[30vw] md:w-[145px] h-auto brightness-0 invert" />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="landing-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[1.25vw] md:gap-[5px] text-white hover:text-white/70 transition-colors"
          >
            <span aria-hidden="true" className="block h-[1.5px] w-[5.2vw] md:w-6 bg-current" />
            <span aria-hidden="true" className="block h-[1.5px] w-[5.2vw] md:w-6 bg-current" />
            <span aria-hidden="true" className="block h-[1.5px] w-[5.2vw] md:w-6 bg-current" />
          </button>
          {menuOpen && (
            <nav id="landing-menu" aria-label="Main navigation" className="absolute right-[4.5vw] top-full mt-2 w-[min(260px,calc(100vw-3rem))] border border-white/15 bg-black/95 backdrop-blur-md px-5 py-3 md:right-12">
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
          <div className="absolute inset-x-0 top-[22.5vw] flex flex-col items-center md:static">
            <div data-a className="opacity-0 translate-y-8 transition-all duration-[1.2s] ease-out mb-[3vw] md:mb-4">
              <img
                src={logo}
                alt="SEXTACY"
                className="w-[76vw] md:w-[40vw] lg:w-[30vw] brightness-0 invert"
              />
            </div>
            <p
              data-a
              className="opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-300 text-white/90 md:text-white/50 text-[3.1vw] md:text-sm tracking-[0.45em] md:tracking-[0.4em] uppercase font-normal italic md:not-italic md:font-medium whitespace-nowrap"
              style={{ fontFamily: clashFont }}
            >
              Respect the music.
            </p>
          </div>
          <button
            data-a
            onClick={scrollToContent}
            className="absolute top-[113.3vw] flex items-center justify-center w-[52.5vw] h-[9vw] min-h-[36px] md:w-auto md:h-auto md:static md:mt-[9rem] opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-500 border border-white/90 md:border-white/30 md:px-10 md:py-4 text-[3.25vw] md:text-xs tracking-[0.28em] md:tracking-[0.3em] uppercase text-white md:text-white/70 hover:text-white hover:border-white hover:bg-white/5 font-medium"
            style={{ fontFamily: clashFont }}
          >
            Explore now
          </button>
          <button type="button" aria-label="Scroll to next event" onClick={scrollToContent} className="absolute top-[125.2vw] left-1/2 -translate-x-1/2 w-11 h-[7vw] flex items-center justify-center md:hidden">
            <span aria-hidden="true" className="block h-[3vw] w-[3vw] rotate-45 border-b-[1.5px] border-r-[1.5px] border-white -translate-y-1" />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 hidden md:block bg-gradient-to-t from-black to-transparent pointer-events-none" />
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
          title="MERCH DROP //02"
          description="The collection."
          image={merchDrop}
          imageClass="!object-contain !h-auto md:!h-auto !opacity-100"
          featuredMerch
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
          imageClass="!object-contain bg-black"
        />
      </div>

      {/* Bottom spacing */}
      <div className="h-6 md:h-10 border-t border-white/15" />
    </div>
  );
};

export default Landing;

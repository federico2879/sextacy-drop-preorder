import { useEffect, useRef } from "react";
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
  title,
  description,
  image,
  cta,
  link,
  reverse = false,
  imageClass = "",
  featuredEvent = false,
}: {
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
      <section className="relative h-[clamp(470px,138vw,680px)] md:h-[100svh] flex items-center justify-center overflow-hidden">
        <img
          src={events2}
          alt=""
          className="absolute left-0 top-[25%] w-full h-[64%] object-cover object-center [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_78%,transparent)] md:inset-0 md:h-full md:[mask-image:none]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black pointer-events-none md:from-black/60" />

        <div className="relative z-10 flex h-full w-full flex-col items-center text-center justify-start pt-[10vw] px-6 md:h-auto md:w-auto md:pt-0 md:justify-center md:translate-y-14">
          <div data-a className="opacity-0 translate-y-8 transition-all duration-[1.2s] ease-out mb-3 md:mb-10">
            <img
              src={logo}
              alt="SEXTACY"
              className="w-[78vw] max-w-[500px] md:max-w-none md:w-[40vw] lg:w-[30vw] brightness-0 invert"
            />
          </div>
          <p
            data-a
            className="opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-300 text-white/75 md:text-white/40 text-[11px] md:text-sm tracking-[0.4em] uppercase md:mb-[13.5rem] font-medium"
            style={{ fontFamily: clashFont }}
          >
            Respect the music.
          </p>
          <button
            data-a
            onClick={scrollToContent}
            className="opacity-0 translate-y-8 transition-all duration-1000 ease-out delay-500 absolute bottom-[12%] md:static border border-white/80 md:border-white/30 px-10 py-4 text-xs tracking-[0.3em] uppercase text-white md:text-white/70 bg-black/35 md:bg-transparent hover:text-white hover:border-white hover:bg-white/5 transition-colors duration-500 font-medium"
            style={{ fontFamily: clashFont }}
          >
            Explore now
          </button>
          <span aria-hidden="true" className="absolute bottom-[5%] h-3 w-3 rotate-45 border-b border-r border-white/80 md:hidden" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </section>

      {/* ─── SECTIONS ─── */}
      <div id="landing-sections" className="space-y-8">
        <div>
          <section className="md:hidden grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center gap-3 border-t border-white/15 px-4 py-6 bg-[radial-gradient(ellipse_at_bottom_right,rgba(160,0,0,0.16),transparent_65%)]">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-white/65 mb-3">
                <span aria-hidden="true" className="text-red-600 text-lg leading-none">✦</span>
                Next event
              </p>
              <h2 className="text-[clamp(1.1rem,5.4vw,2rem)] font-semibold uppercase leading-[1.05] tracking-[0.04em]">
                SEXTACY ONE
              </h2>
              <p className="mt-2 text-[10px] tracking-[0.18em] uppercase text-white/85">TUE 22ND DEC</p>
              <p className="mt-2 text-[11px] leading-relaxed text-white/60">One Le Box · Dante (Lost Boys)<br />Free entry till 00:30</p>
              <a
                href={ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center justify-center border border-white/80 px-3 py-2 text-[10px] tracking-[0.14em] uppercase text-white hover:bg-white hover:text-black transition-colors"
              >
                Get tickets ↗
              </a>
            </div>
            <img src={eventPoster} alt="SEXTACY ONE / TUE 22ND DEC" className="block w-full h-auto object-contain" />
          </section>
          <div className="hidden md:block">
          <Section
          title="SEXTACY ONE / TUE 22ND DEC"
          description="One Le Box. Special guest Dante (Lost Boys). Free entry till 00:30."
          image={eventPoster}
          imageClass="!object-contain !h-auto md:!h-auto !opacity-100"
          featuredEvent
          cta="Get tickets"
          link={ticketUrl}
        />
          </div>
        </div>
        <Section
          title="Merch"
          description="The collection."
          image={events2}
          imageClass="!object-contain !h-auto md:!h-auto"
          cta="View collection"
          link="/merch"
          reverse
        />
        <Section
          title="Community"
          description="Join the movement."
          image={community1}
          cta="Join WhatsApp"
          link="https://chat.whatsapp.com/LZc7UYX11WCH8GGeEa6pYS"
        />
        <Section
          title="Playlist"
          description="Listen to the sound."
          image={playlist1}
          cta="Open Spotify"
          link="https://open.spotify.com/playlist/3OEVaCS4RF6VJmto6PD64l?si=7f872c580c4a48a2"
          reverse
        />
        <Section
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

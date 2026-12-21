import { editorialImages } from "@/data/products";

interface MarqueeProps {
  images?: string[];
  speed?: number;
  cardWidth?: string;
}

const Marquee = ({
  images = editorialImages,
  speed = 40,
  cardWidth = "w-[min(78vw,430px)] sm:w-[min(48vw,430px)] lg:w-[clamp(340px,31vw,440px)]",
}: MarqueeProps) => {
  const items = [...images, ...images];

  if (images.length === 0) return null;

  return (
    <div className="w-full overflow-hidden py-4 motion-reduce:overflow-x-auto">
      <div
        className="flex w-max animate-marquee gap-3 sm:gap-4 hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animationDuration: `${speed}s` }}
      >
        {items.map((src, i) => (
          <div
            key={i}
            aria-hidden={i >= images.length || undefined}
            className={`${cardWidth} flex-shrink-0 aspect-[3/2] overflow-hidden rounded-xl`}
          >
            <img
              src={src}
              alt=""
              className="h-full w-full object-cover block"
              loading={i < images.length ? "eager" : "lazy"}
              fetchPriority={i < 3 ? "high" : "auto"}
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

const MESSAGE = "TRANSFORMAMOS RESULTADOS EM REPUTAÇÃO";

export function LogoMarquee() {
  const items = Array.from({ length: 6 }, () => MESSAGE);
  return (
    <div
      className="relative overflow-hidden py-10 group"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
      }}
      aria-label={MESSAGE}
    >
      <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused] w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-16 pr-16" aria-hidden="true">
            {items.map((text, i) => (
              <span
                key={i}
                className="text-xl md:text-2xl tracking-[0.32em] font-medium text-muted-foreground/70 hover:text-foreground transition-colors"
              >
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

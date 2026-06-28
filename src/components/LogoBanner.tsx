/**
 * Full-bleed logo banner shown at the top of <main>, before the hero.
 * Uses the metallic-gold SVG logo on the obsidian background.
 */
export function LogoBanner() {
  return (
    <section
      aria-label="L.J. Consulting"
      className="relative w-full bg-obsidian border-b border-gold/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex items-center justify-center">
        <img
          src="/logo.svg"
          alt="L.J. Consulting – Business Developer"
          className="w-full max-w-2xl h-auto"
          width={600}
          height={220}
          fetchPriority="high"
        />
      </div>
      {/* Soft gold ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-gold/5 blur-3xl rounded-full"></div>
      </div>
    </section>
  );
}
interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export const PageHero = ({ eyebrow, title, subtitle }: PageHeroProps) => {
  return (
    <section className="relative bg-brand-black text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,hsl(var(--brand-red))_0%,transparent_50%)]" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(135deg,transparent_0%,hsl(var(--brand-red))_100%)]" />
      <div className="container relative py-20 md:py-28">
        {eyebrow && (
          <p className="text-brand-red text-sm font-semibold tracking-[0.3em] mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-5xl md:text-7xl font-bold leading-none mb-6 text-shadow-hero">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-brand-red via-brand-red-dark to-transparent" />
    </section>
  );
};

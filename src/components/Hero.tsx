import heroImg from "@/assets/hero-tanker.jpg";

export const Hero = () => {
  return (
    <section className="relative h-[600px] md:h-[680px] overflow-hidden">
      <img
        src={heroImg}
        alt="IHP Logistics Oil & Gas operations"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1024}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-brand-black/30" />

      {/* Slider dots */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${
              i === 0 ? "bg-brand-red" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      <div className="container relative z-10 h-full flex flex-col justify-end pb-20">
        <p className="text-white/80 text-sm tracking-wider uppercase mb-3">
          IHP Logistics Oil & Gas Investment Ltd
        </p>
        <h1 className="font-display text-6xl md:text-8xl font-bold text-white text-shadow-hero leading-none mb-6">
          Fueling Niger
        </h1>
        <p className="text-white/90 text-lg md:text-xl max-w-2xl text-shadow-hero">
          Reliable petroleum logistics, distribution and investment from Illela,
          Tahoua — powering communities across the Sahel.
        </p>
      </div>
    </section>
  );
};

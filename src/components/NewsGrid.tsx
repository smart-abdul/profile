import management from "@/assets/news-management.jpg";
import oil from "@/assets/news-oil.jpg";
import safety from "@/assets/news-safety.jpg";
import africa from "@/assets/news-africa.jpg";

const news = [
  {
    img: management,
    title: "LEADERSHIP UPDATE",
    desc: "IHP Logistics strengthens its leadership team to scale operations across Niger Republic and West Africa.",
  },
  {
    img: oil,
    title: "QUALITY FUEL DELIVERY",
    desc: "Our fleet ensures consistent, on-time delivery of high-quality petroleum products from depot to station.",
  },
  {
    img: safety,
    title: "SAFETY, SECURITY AND HEALTH",
    desc: "Safety is a core value at IHP Logistics — we operate to the highest standards across every transport route.",
  },
  {
    img: africa,
    title: "POWERING THE SAHEL",
    desc: "Reliable energy access drives economic growth, jobs and opportunity across Niger and neighboring nations.",
  },
];

export const NewsGrid = () => {
  return (
    <section className="py-24 bg-muted/40">
      <div className="container">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-brand-red text-sm font-semibold tracking-widest mb-2">
              PRESS CENTER
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-black">
              Latest News & Stories
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {news.map((n) => (
            <article key={n.title} className="group cursor-pointer">
              <div className="overflow-hidden mb-5 aspect-[3/2]">
                <img
                  src={n.img}
                  alt={n.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="font-display text-lg font-bold text-brand-black mb-3 group-hover:text-brand-red transition-colors tracking-wide">
                {n.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {n.desc}
              </p>
              <div className="mt-4 inline-flex items-center text-sm font-semibold text-brand-red">
                Read more <span className="ml-1">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

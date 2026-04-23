import energy from "@/assets/card-energy.jpg";
import partnerships from "@/assets/card-partnerships.jpg";
import people from "@/assets/card-people.jpg";
import chains from "@/assets/card-chains.jpg";

const cards = [
  {
    img: energy,
    title: "Fuel\nLogistics",
    desc: "End-to-end transport and distribution of petroleum products across Niger and the wider Sahel region.",
  },
  {
    img: partnerships,
    title: "Strategic\nPartnerships",
    desc: "Building lasting relationships with suppliers, governments and communities to secure energy access.",
  },
  {
    img: people,
    title: "Empowering Our\nPeople",
    desc: "Investing in local talent in Tahoua and beyond to grow Niger's energy workforce.",
  },
  {
    img: chains,
    title: "Energy\nInvestment",
    desc: "Channeling capital into infrastructure that integrates and strengthens Niger's oil & gas value chain.",
  },
];

export const WhatWeDo = () => {
  return (
    <section className="pb-24 bg-background">
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c) => (
          <article
            key={c.title}
            className="group relative h-[420px] overflow-hidden cursor-pointer shadow-card"
          >
            <img
              src={c.img}
              alt={c.title.replace("\n", " ")}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-card" />
            <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/30 transition-colors duration-500" />

            <div className="relative h-full flex flex-col justify-end p-6 text-white">
              <h3 className="font-display text-3xl font-bold whitespace-pre-line leading-tight text-shadow-hero">
                {c.title}
              </h3>
              <p className="text-sm text-white/0 group-hover:text-white/95 max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-500 mt-0 group-hover:mt-3">
                {c.desc}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

import { ArrowRight, FileText, TrendingUp, Newspaper, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  {
    icon: FileText,
    label: "OUR SERVICES",
    lines: [
      { text: "FUEL LOGISTICS", to: "/logistics" },
      { text: "DISTRIBUTION NETWORK", to: "/stations" },
    ],
  },
  {
    icon: TrendingUp,
    label: "INVESTMENTS",
    lines: [
      { text: "INFRASTRUCTURE PROJECTS", to: "/investments" },
      { text: "PARTNERSHIP OPPORTUNITIES", to: "/investments" },
    ],
  },
  {
    icon: Newspaper,
    label: "PRESS RELEASES",
    lines: [
      { text: "LATEST NEWS", to: "/press-center" },
      { text: "COMPANY UPDATES", to: "/press-center" },
    ],
  },
  {
    icon: Phone,
    label: "CONTACT US",
    lines: [
      { text: "+227 88 34 48 46", to: "/contact" },
      { text: "IHPNIGLTD@GMAIL.COM", to: "/contact" },
    ],
  },
];

export const InvestorBar = () => {
  return (
    <section className="bg-brand-black text-white">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.label}
              className="group p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10 last:border-r-0 hover:bg-brand-red hover:text-brand-black transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <Icon className="h-5 w-5 text-brand-red group-hover:text-brand-black transition-colors" />
                <h4 className="font-display text-base font-semibold tracking-wider">
                  {it.label}
                </h4>
              </div>
              <ul className="space-y-3">
                {it.lines.map((l) => (
                  <li key={l.text}>
                    <Link
                      to={l.to}
                      className="text-sm text-white/80 group-hover:text-brand-black flex items-center gap-2 hover:underline"
                    >
                      <ArrowRight className="h-3 w-3 shrink-0" />
                      {l.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

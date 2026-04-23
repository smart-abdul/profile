import { Facebook, Linkedin, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const columns = [
  {
    h: "Company",
    links: [
      { label: "About IHP", to: "/company" },
      { label: "Careers", to: "/careers" },
      { label: "News", to: "/press-center" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    h: "Business",
    links: [
      { label: "Logistics", to: "/logistics" },
      { label: "Products", to: "/products" },
      { label: "Investments", to: "/investments" },
      { label: "Tenders", to: "/tenders" },
    ],
  },
];

export const SiteFooter = () => {
  return (
    <footer className="bg-brand-black text-white/80">
      <div className="container py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-5">
            <div className="w-10 h-10 bg-brand-red flex items-center justify-center font-display font-bold text-xl text-brand-black">
              IHP
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-lg tracking-wide text-white">
                IHP LOGISTICS
              </div>
              <div className="text-[10px] tracking-[0.3em] text-white/60">
                OIL & GAS INVESTMENT LTD
              </div>
            </div>
          </Link>
          <p className="text-sm leading-relaxed">
            Reliable oil & gas logistics, distribution and energy investment
            serving Niger Republic and West Africa.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.h}>
            <h4 className="font-display text-base text-white tracking-wider mb-4">
              {col.h.toUpperCase()}
            </h4>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-brand-red transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-display text-base text-white tracking-wider mb-4">
            CONTACT
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-brand-red shrink-0" />
              <span>Illela, Tahoua<br />Niger Republic</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand-red shrink-0" />
              <a href="tel:+22788344846" className="hover:text-brand-red transition-colors">
                +227 88 34 48 46
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-red shrink-0" />
              <a href="mailto:IHPNIGLTD@GMAIL.COM" className="hover:text-brand-red transition-colors break-all">
                IHPNIGLTD@GMAIL.COM
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} IHP Logistics Oil & Gas Investment Limited. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Linkedin, Youtube].map((I, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="h-9 w-9 grid place-items-center border border-white/20 hover:bg-brand-red hover:border-brand-red hover:text-brand-black transition-colors"
              >
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

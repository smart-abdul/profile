import { Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const topLinks = [
  { label: "Stations", to: "/stations" },
  { label: "Tenders", to: "/tenders" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

const navLinks = [
  { label: "COMPANY", to: "/company" },
  { label: "LOGISTICS", to: "/logistics" },
  { label: "INVESTMENTS", to: "/investments" },
  { label: "PRESS CENTER", to: "/press-center" },
  { label: "PRODUCTS", to: "/products" },
  { label: "SUSTAINABILITY", to: "/sustainability" },
];

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-50">
      {/* Top accent bar */}
      <div className="bg-brand-red text-primary-foreground text-sm">
        <div className="container flex items-center justify-between py-2">
          <span className="font-semibold tracking-wide">Niger Republic · West Africa</span>
          <nav className="hidden md:flex items-center gap-6">
            {topLinks.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "hover:text-primary-foreground/80 transition-colors",
                    isActive && "underline underline-offset-4",
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search..."
                className="bg-white text-foreground rounded-sm pl-8 pr-3 py-1 text-xs w-44 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>
          </nav>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-brand-black text-white">
        <div className="container flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-red flex items-center justify-center font-display font-bold text-xl text-brand-black">
              IHP
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-lg tracking-wide">
                IHP LOGISTICS
              </div>
              <div className="text-[10px] tracking-[0.3em] text-white/70">
                OIL & GAS INVESTMENT LTD
              </div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-semibold tracking-wide text-white/90 hover:text-brand-red transition-colors",
                    isActive && "text-brand-red",
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

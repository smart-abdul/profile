import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { FileText, Calendar } from "lucide-react";

const tenders = [
  {
    ref: "IHP/T/2026/01",
    title: "Supply of Tanker Trucks",
    deadline: "30 May 2026",
    status: "Open",
  },
  {
    ref: "IHP/T/2026/02",
    title: "Depot Maintenance Services — Illela",
    deadline: "15 June 2026",
    status: "Open",
  },
  {
    ref: "IHP/T/2026/03",
    title: "Security Services — Tahoua Region",
    deadline: "10 July 2026",
    status: "Upcoming",
  },
];

const Tenders = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="PROCUREMENT"
        title="Tenders & Opportunities"
        subtitle="Current procurement opportunities with IHP Logistics Oil & Gas Investment Limited."
      />

      <section className="py-20 bg-background">
        <div className="container space-y-4">
          {tenders.map((t) => (
            <div
              key={t.ref}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-muted/40 border-l-4 border-brand-red hover:shadow-card transition-shadow"
            >
              <div className="flex items-start gap-4">
                <FileText className="h-6 w-6 text-brand-red mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground tracking-widest mb-1">
                    {t.ref}
                  </p>
                  <h3 className="font-display text-xl font-bold text-brand-black">
                    {t.title}
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {t.deadline}
                </div>
                <span
                  className={`px-3 py-1 text-xs font-bold tracking-wider ${
                    t.status === "Open"
                      ? "bg-brand-red text-brand-black"
                      : "bg-brand-black text-white"
                  }`}
                >
                  {t.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-muted/40">
        <div className="container max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-brand-black mb-4">
            Submit a Bid
          </h2>
          <p className="text-foreground/80 mb-6">
            Send your tender submission or request the full bid package via
            email.
          </p>
          <a
            href="mailto:IHPNIGLTD@GMAIL.COM"
            className="inline-block bg-brand-black text-white font-display tracking-wider px-8 py-4 hover:bg-brand-red hover:text-brand-black transition-colors"
          >
            IHPNIGLTD@GMAIL.COM
          </a>
        </div>
      </section>
    </PageLayout>
  );
};

export default Tenders;

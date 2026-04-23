import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { MapPin, Clock, Fuel } from "lucide-react";

const stations = [
  { name: "Illela Main Depot", location: "Illela, Tahoua Region", hours: "24/7", services: "Petrol · Diesel · Kerosene" },
  { name: "Tahoua Central Station", location: "Tahoua City", hours: "05:00 – 23:00", services: "Petrol · Diesel · Lubricants" },
  { name: "Birni N'Konni Station", location: "Birni N'Konni, Tahoua", hours: "05:00 – 22:00", services: "Petrol · Diesel" },
  { name: "Madaoua Station", location: "Madaoua, Tahoua", hours: "06:00 – 22:00", services: "Petrol · Diesel · LPG" },
];

const Stations = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="OUR NETWORK"
        title="Stations & Depots"
        subtitle="Find IHP Logistics fuel stations and depots across Tahoua region and beyond."
      />

      <section className="py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-6">
          {stations.map((s) => (
            <div
              key={s.name}
              className="p-8 bg-muted/40 border-l-4 border-brand-red hover:bg-brand-black hover:text-white group transition-colors"
            >
              <h3 className="font-display text-2xl font-bold text-brand-black group-hover:text-white mb-4 transition-colors">
                {s.name}
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-brand-red shrink-0" />
                  <span>{s.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-brand-red shrink-0" />
                  <span>{s.hours}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Fuel className="h-4 w-4 text-brand-red shrink-0" />
                  <span>{s.services}</span>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Stations;

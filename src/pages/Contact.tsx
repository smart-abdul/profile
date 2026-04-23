import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:IHPNIGLTD@GMAIL.COM?subject=${subject}&body=${body}`;
    toast.success("Opening your email app…");
  };

  return (
    <PageLayout>
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Contact IHP Logistics"
        subtitle="We're ready to discuss logistics, partnerships and investment opportunities — reach out from anywhere in the world."
      />

      <section className="py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-black mb-8">
              Reach Us Directly
            </h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="h-12 w-12 bg-brand-red/10 grid place-items-center shrink-0">
                  <MapPin className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-black tracking-wider">
                    HEAD OFFICE
                  </p>
                  <p className="text-foreground/80">
                    Illela, Tahoua
                    <br />
                    Niger Republic
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="h-12 w-12 bg-brand-red/10 grid place-items-center shrink-0">
                  <Phone className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-black tracking-wider">
                    PHONE
                  </p>
                  <a
                    href="tel:+22788344846"
                    className="text-foreground/80 hover:text-brand-red transition-colors"
                  >
                    +227 88 34 48 46
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="h-12 w-12 bg-brand-red/10 grid place-items-center shrink-0">
                  <Mail className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-black tracking-wider">
                    EMAIL
                  </p>
                  <a
                    href="mailto:IHPNIGLTD@GMAIL.COM"
                    className="text-foreground/80 hover:text-brand-red transition-colors break-all"
                  >
                    IHPNIGLTD@GMAIL.COM
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="h-12 w-12 bg-brand-red/10 grid place-items-center shrink-0">
                  <Clock className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-black tracking-wider">
                    HOURS
                  </p>
                  <p className="text-foreground/80">
                    Mon – Sat · 08:00 – 18:00
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="bg-muted/40 p-8 space-y-5">
            <h2 className="font-display text-3xl font-bold text-brand-black mb-2">
              Send a Message
            </h2>
            <div>
              <label className="block text-sm font-semibold text-brand-black mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-black mb-2">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-black mb-2">
                Message
              </label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-brand-red transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-red text-brand-black font-display font-bold tracking-wider py-4 hover:bg-brand-red-dark transition-colors"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;

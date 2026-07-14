import { createFileRoute } from "@tanstack/react-router";
import { PageTransition, Reveal } from "@/components/PageTransition";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CreditCard, Lock, ChevronLeft, ChevronRight } from "lucide-react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking — Roa Interiors" },
      { name: "description", content: "Book an introductory consult with Roa Interiors or send us a note about your project." },
      { property: "og:title", content: "Contact & Booking — Roa Interiors" },
      { property: "og:description", content: "Book a consult or send us a note about your project." },
    ],
  }),
  component: Contact,
});

const services = [
  { id: "consult", label: "Concept Consultation", price: 350, duration: "90 min" },
  { id: "virtual", label: "Virtual Design Session", price: 550, duration: "2 hours" },
  { id: "onsite", label: "On-site Discovery Visit", price: 950, duration: "Half day" },
] as const;

const times = ["9:00", "10:30", "13:00", "14:30", "16:00"];

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please share your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  message: z.string().trim().min(10, "A few more words, please").max(1000),
});

function Contact() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Say hello</p>
          <h1 className="mt-4 max-w-4xl font-display text-6xl leading-tight text-navy-deep md:text-7xl">
            Let's start a <span className="italic text-gradient-gold">conversation.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-20 grid max-w-7xl gap-16 px-6 md:grid-cols-2 lg:px-10">
        <Reveal><Booking /></Reveal>
        <Reveal delay={0.1}><InquiryForm /></Reveal>
      </section>
    </PageTransition>
  );
}

function Booking() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<(typeof services)[number]["id"]>("consult");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [month, setMonth] = useState(() => { const d = new Date(); d.setDate(1); return d; });
  const [details, setDetails] = useState({ name: "", email: "", card: "", exp: "", cvc: "" });
  const [done, setDone] = useState(false);

  const chosen = services.find((s) => s.id === service)!;
  const canNext = [true, !!date && !!time, details.name && details.email && details.card.length >= 12][step];

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const first = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const today = new Date(); today.setHours(0, 0, 0, 0);

  return (
    <div className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Book a session</p>
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i <= step ? "w-8 bg-gradient-gold" : "w-4 bg-sand"}`} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 14 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-gold">
              <Check className="h-8 w-8 text-navy-deep" />
            </motion.div>
            <h3 className="mt-6 font-display text-3xl text-navy-deep">You're booked</h3>
            <p className="mt-2 text-muted-foreground">We'll email a confirmation and calendar invite shortly.</p>
          </motion.div>
        ) : (
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="mt-8">
            {step === 0 && (
              <div className="space-y-3">
                <h3 className="font-display text-2xl text-navy-deep">Choose a service</h3>
                {services.map((s) => (
                  <button key={s.id} onClick={() => setService(s.id)} className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-all duration-500 ${service === s.id ? "border-transparent bg-navy-deep text-cream" : "border-border bg-background hover:border-gold"}`}>
                    <div>
                      <div className="font-display text-lg">{s.label}</div>
                      <div className={`text-xs uppercase tracking-[0.16em] ${service === s.id ? "text-gold" : "text-muted-foreground"}`}>{s.duration}</div>
                    </div>
                    <div className="font-serif text-xl italic">${s.price}</div>
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div>
                <h3 className="font-display text-2xl text-navy-deep">Pick a date & time</h3>
                <div className="mt-6 flex items-center justify-between">
                  <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="rounded-full border border-border p-2"><ChevronLeft className="h-4 w-4" /></button>
                  <div className="font-display text-lg text-navy-deep">{month.toLocaleString("en-US", { month: "long", year: "numeric" })}</div>
                  <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="rounded-full border border-border p-2"><ChevronRight className="h-4 w-4" /></button>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
                  {["S","M","T","W","T","F","S"].map((d, i) => <div key={i}>{d}</div>)}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1">
                  {Array.from({ length: first }).map((_, i) => <div key={"e" + i} />)}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const d = new Date(month.getFullYear(), month.getMonth(), day);
                    const past = d < today;
                    const wknd = d.getDay() === 0 || d.getDay() === 6;
                    const disabled = past || wknd;
                    const active = date && d.toDateString() === date.toDateString();
                    return (
                      <button key={day} disabled={disabled} onClick={() => { setDate(d); setTime(null); }} className={`aspect-square rounded-lg text-sm transition-all duration-300 ${active ? "bg-navy-deep text-cream" : disabled ? "text-muted-foreground/40" : "text-navy-deep hover:bg-sand/60"}`}>{day}</button>
                    );
                  })}
                </div>
                {date && (
                  <div className="mt-6">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Available times</p>
                    <div className="mt-3 grid grid-cols-3 gap-2 md:grid-cols-5">
                      {times.map((t) => (
                        <button key={t} onClick={() => setTime(t)} className={`rounded-lg border px-3 py-2 text-sm transition-all duration-300 ${time === t ? "border-transparent bg-gradient-gold text-navy-deep" : "border-border text-navy-deep hover:border-gold"}`}>{t}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-display text-2xl text-navy-deep">Your details</h3>
                <Field label="Full name" value={details.name} onChange={(v) => setDetails({ ...details, name: v })} />
                <Field label="Email" type="email" value={details.email} onChange={(v) => setDetails({ ...details, email: v })} />
                <div className="rounded-2xl border border-border bg-background p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-navy-deep"><CreditCard className="h-4 w-4" /> Card details</div>
                    <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground"><Lock className="h-3 w-3" /> Secure</div>
                  </div>
                  <div className="mt-4 space-y-3">
                    <Field label="Card number" value={details.card} onChange={(v) => setDetails({ ...details, card: v.replace(/\D/g, "").slice(0, 16) })} placeholder="4242 4242 4242 4242" />
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Expiry" value={details.exp} onChange={(v) => setDetails({ ...details, exp: v.slice(0, 5) })} placeholder="MM/YY" />
                      <Field label="CVC" value={details.cvc} onChange={(v) => setDetails({ ...details, cvc: v.replace(/\D/g, "").slice(0, 4) })} placeholder="123" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-sand/50 px-5 py-4 text-sm">
                  <span className="text-navy-deep">{chosen.label}</span>
                  <span className="font-display text-xl italic text-navy-deep">${chosen.price}</span>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!done && (
        <div className="mt-8 flex items-center justify-between">
          <button disabled={step === 0} onClick={() => setStep(step - 1)} className="text-xs uppercase tracking-[0.18em] text-muted-foreground disabled:opacity-40">Back</button>
          <button disabled={!canNext} onClick={() => (step === 2 ? setDone(true) : setStep(step + 1))} className="rounded-full bg-navy-deep px-6 py-3 text-xs uppercase tracking-[0.2em] text-cream transition-transform duration-500 hover:scale-[1.03] disabled:opacity-40">
            {step === 2 ? `Pay $${chosen.price}` : "Continue"}
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, error }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; error?: string }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-navy-deep outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/30" />
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function InquiryForm() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = inquirySchema.safeParse(v);
    if (!r.success) {
      const flat = r.error.flatten().fieldErrors;
      setErr({ name: flat.name?.[0] ?? "", email: flat.email?.[0] ?? "", message: flat.message?.[0] ?? "" });
      return;
    }
    setErr({});
    setSent(true);
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10">
      <p className="text-xs uppercase tracking-[0.24em] text-gold">Or send a note</p>
      <h3 className="mt-3 font-display text-3xl text-navy-deep">Tell us about your project</h3>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 14 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-gold">
              <Check className="h-8 w-8 text-navy-deep" />
            </motion.div>
            <p className="mt-6 font-display text-2xl text-navy-deep">Thank you — we've got your note.</p>
            <p className="mt-2 text-muted-foreground">Monica personally replies within two business days.</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} className="mt-8 space-y-5" initial={{ opacity: 1 }}>
            <Field label="Your name" value={v.name} onChange={(x) => setV({ ...v, name: x })} error={err.name} />
            <Field label="Email" type="email" value={v.email} onChange={(x) => setV({ ...v, email: x })} error={err.email} />
            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">A little about the project</span>
              <textarea value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} rows={5} className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-navy-deep outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/30" />
              {err.message && <span className="mt-1 block text-xs text-destructive">{err.message}</span>}
            </label>
            <button type="submit" className="w-full rounded-full bg-navy-deep px-6 py-4 text-xs uppercase tracking-[0.22em] text-cream transition-transform duration-500 hover:scale-[1.01]">
              Send inquiry
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

import { site, formatAddress, mapEmbedUrl } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";

function CircleIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white">
      {children}
    </span>
  );
}

export function ContactSection({
  heading = "Ready to get back on the road?",
  intro = "Send a message and we will reply as soon as we can—usually the same business day. For urgent needs, call us directly.",
  showIntroBlock = true,
  formVariant,
}: {
  heading?: string;
  intro?: string;
  showIntroBlock?: boolean;
  /** Override form styling; default follows showIntroBlock */
  formVariant?: "default" | "premium";
}) {
  const premium = showIntroBlock;
  const form = formVariant ?? (showIntroBlock ? "premium" : "default");

  return (
    <section id="schedule" className="bg-[#070708] py-16 sm:py-20">
      <ScrollReveal className="mx-auto max-w-6xl overflow-hidden px-4 sm:px-6 lg:px-8">
        <iframe
          title="Vocks Auto Repair on Google Maps"
          src={mapEmbedUrl}
          className="aspect-[16/9] min-h-[280px] w-full rounded-xl border border-white/10 grayscale-[20%] sm:min-h-[360px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </ScrollReveal>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {premium ? (
          <div className="mt-14 border-t border-white/10 pt-14">
            <div className="mb-10 flex items-center gap-3">
              <span className="h-px w-8 bg-accent-blue" aria-hidden />
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent-blue">
                Get in touch
              </p>
            </div>
            <ScrollReveal>
              <h2 className="font-display max-w-3xl text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {heading}
              </h2>
              <p className="mt-3 max-w-2xl border-l-4 border-white/20 pl-4 text-zinc-400">{intro}</p>
            </ScrollReveal>
          </div>
        ) : null}

        <div
          className={`grid gap-12 lg:grid-cols-2 lg:gap-16 ${premium ? "mt-10" : "mt-6"}`}
        >
          <ScrollReveal direction="left" className="space-y-8">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <CircleIcon>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M5 4h4l2 4-2 1.5c1 2 3.5 4.5 5.5 5.5L16 13l4 2v4a1 1 0 0 1-1.1 1C8.44 19 5 9.56 5 5.1A1 1 0 0 1 6 4Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </CircleIcon>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Phone</p>
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="focus-ring mt-1 text-lg font-bold text-white hover:text-accent-blue"
                  >
                    {site.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <CircleIcon>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </CircleIcon>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Address</p>
                  <address className="mt-1 not-italic text-base leading-relaxed text-zinc-200">
                    {formatAddress().split("\n").map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </li>
              <li className="flex gap-4">
                <CircleIcon>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M12 8v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </CircleIcon>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Hours</p>
                  <p className="mt-1 text-base text-zinc-200">{site.hours.weekdays}</p>
                  <p className="text-sm text-zinc-500">{site.hours.saturday}</p>
                </div>
              </li>
            </ul>
            <a
              href={`tel:${site.phoneTel}`}
              className="btn-primary focus-ring inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-md py-4 text-sm font-bold uppercase tracking-wide text-white"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 4h4l2 4-2 1.5c1 2 3.5 4.5 5.5 5.5L16 13l4 2v4a1 1 0 0 1-1.1 1C8.44 19 5 9.56 5 5.1A1 1 0 0 1 6 4Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              Call now
            </a>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <ContactForm id="contact-form-home" variant={form} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

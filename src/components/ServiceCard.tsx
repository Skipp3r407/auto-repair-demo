import Link from "next/link";
import type { ServiceDef } from "@/lib/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { cn } from "@/lib/cn";

export function ServiceCard({ service, className }: { service: ServiceDef; className?: string }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group glass-panel relative flex h-full flex-col rounded-2xl p-5 transition duration-300",
        "hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_20px_60px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex rounded-lg bg-white/[0.04] p-2 ring-1 ring-white/10 transition group-hover:ring-accent/30">
          <ServiceIcon icon={service.icon} className="h-7 w-7 text-accent-blue" />
        </span>
        <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-200/90">
          Learn more
        </span>
      </div>
      <h3 className="font-display mt-4 text-lg font-semibold text-white">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{service.short}</p>
      <span className="mt-4 inline-flex text-sm font-semibold text-accent-blue transition group-hover:text-sky-200">
        View service
        <span className="ml-1 transition group-hover:translate-x-0.5" aria-hidden>
          →
        </span>
      </span>
    </Link>
  );
}

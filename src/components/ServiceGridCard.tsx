import Link from "next/link";
import type { ServiceDef } from "@/lib/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { cn } from "@/lib/cn";

export function ServiceGridCard({ service }: { service: ServiceDef }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full min-h-[11rem] flex-col bg-[#09090b] p-6 transition-colors duration-300",
        "hover:bg-white/[0.035]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-blue",
      )}
    >
      <span className="inline-flex rounded-md bg-white/[0.04] p-2 ring-1 ring-white/10 transition group-hover:ring-accent/40">
        <ServiceIcon icon={service.icon} className="h-6 w-6 text-accent-blue" />
      </span>
      <h3 className="font-display mt-4 text-sm font-bold uppercase tracking-[0.06em] text-white">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{service.short}</p>
      <span className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-accent-blue/80 transition group-hover:translate-x-0.5 group-hover:text-sky-200">
        View service
        <span className="ml-1" aria-hidden>
          →
        </span>
      </span>
    </Link>
  );
}

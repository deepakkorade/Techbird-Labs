import React from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Globe, PenTool, Settings } from "lucide-react";
import type { CoreServiceCard } from "@/data/services";

function ServiceIcon({ icon }: { icon: CoreServiceCard["icon"] }) {
  const cls = "h-6 w-6 text-orange-cta";
  switch (icon) {
    case "gear":
      return <Settings className={cls} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className={cls} aria-hidden="true" />;
    case "pen":
      return <PenTool className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
  }
}

export function ServiceCard({ service }: { service: CoreServiceCard }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-orange-soft hover:shadow-md">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-beige-light">
            <ServiceIcon icon={service.icon} />
          </div>
          <span className="font-heading text-2xl font-bold text-beige">
            {service.number}
          </span>
        </div>

        <h3 className="mt-5 font-heading text-xl font-bold text-navy group-hover:text-orange-cta transition-colors">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {service.shortDesc}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-ink">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-cta" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={service.href}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-orange-cta transition-colors"
      >
        <span>Explore {service.title}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}

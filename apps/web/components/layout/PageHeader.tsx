import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ eyebrow, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="bg-[#082B3D] pb-14 pt-32 text-white md:pb-20 md:pt-36">
      <div className="container-editorial">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#F8F7F4]/70">
            <li>
              <Link href="/" className="hover:text-[#C9A66B]">
                Home
              </Link>
            </li>
            {breadcrumbs.map((item) => (
              <React.Fragment key={item.label}>
                <ChevronRight className="h-3.5 w-3.5 text-white/40" />
                <li>
                  {item.href ? (
                    <Link href={item.href} className="hover:text-[#C9A66B]">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[#C9A66B]" aria-current="page">
                      {item.label}
                    </span>
                  )}
                </li>
              </React.Fragment>
            ))}
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A66B]">{eyebrow}</p>
        <h1 className="font-editorial mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F7F4]/80">{description}</p>
      </div>
    </section>
  );
}

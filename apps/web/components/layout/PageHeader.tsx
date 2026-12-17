import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import styles from "./PageHeader.module.css";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;

  breadcrumbs: BreadcrumbItem[];
  panorama?: "services" | "fleet" | "city";
  accent?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  panorama,
  accent,
}: PageHeaderProps) {
  return (
    <section className={panorama ? styles.scene : styles.simple} data-scene={panorama}>
      {panorama && (
        <Image src={"/images/banner-" + panorama + ".webp"} fill priority unoptimized alt="" />
      )}
      <div className="container-editorial relative">
        {!panorama && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-brand-primary">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <ChevronRight className="size-3.5" aria-hidden />
                  {item.href ? (
                    <Link href={item.href} className="hover:underline">
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={styles.copy}>
          <div>
            {(panorama || eyebrow !== breadcrumbs.at(-1)?.label) && (
              <p className={styles.kicker}>{eyebrow}</p>
            )}
            <h1 className="font-editorial font-semibold">
              {title}
              {accent && (
                <>
                  {" "}
                  <em>{accent}</em>
                </>
              )}
            </h1>
          </div>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}

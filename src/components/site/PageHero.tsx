import type { ReactNode } from "react";

export function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="bg-gradient-to-b from-primary-soft to-background py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <h1 className="text-3xl font-extrabold text-primary-dark md:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

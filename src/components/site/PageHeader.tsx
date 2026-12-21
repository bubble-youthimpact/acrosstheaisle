import type { ReactNode } from "react";

interface PageHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly children?: ReactNode;
}

export function PageHeader({ eyebrow, title, children }: PageHeaderProps): React.JSX.Element {
  return (
    <div className="border-b border-border bg-secondary/60">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20 fade-up app:max-md:py-8">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">{title}</h1>
        {children !== undefined && <div className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground app:max-md:text-base">{children}</div>}
      </div>
    </div>
  );
}

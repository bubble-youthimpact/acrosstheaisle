import { useT } from "@/i18n/LangContext";
import { cn } from "@/lib/utils";

interface PortraitProps {
  readonly src: string;
  readonly name: string;
  readonly className?: string;
  readonly priority?: boolean;
}

export function Portrait({ src, name, className, priority = false }: PortraitProps): React.JSX.Element {
  const t = useT();
  return (
    <div className={cn("overflow-hidden bg-muted", className)}>
      <img
        src={src}
        alt={t(`Portrait of ${name}`, `${name}의 초상`)}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="size-full object-cover object-top grayscale-[20%] transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}

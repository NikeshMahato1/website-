import { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

export default function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  if (align === "center") {
    return (
      <Reveal className="mx-auto max-w-3xl text-center">
        <span className="kicker justify-center">
          {index} / {label}
        </span>
        <h2 className="font-display mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
          {title}
        </h2>
        {description && (
          <p className="mt-5 text-base text-muted sm:text-lg">{description}</p>
        )}
      </Reveal>
    );
  }

  return (
    <Reveal>
      <div className="flex flex-col gap-6 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="kicker">
            {index} / {label}
          </span>
          <h2 className="font-display mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
            {title}
          </h2>
        </div>
        {description && (
          <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}

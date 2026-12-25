import { Webhook } from "lucide-react";
import type { Skill } from "@/data/portfolio";
import { techGlyphs, type TechGlyphId } from "@/lib/tech-glyphs";

type TechGlyphProps = {
  glyph: Skill["glyph"];
  className?: string;
};

/** Renders the technology mark for a skill tile. */
export function TechGlyph({ glyph, className }: TechGlyphProps) {
  if (glyph === "webhook") {
    return <Webhook className={className} strokeWidth={1.9} aria-hidden="true" />;
  }

  const data = techGlyphs[glyph as TechGlyphId];

  return (
    <svg
      viewBox={data.viewBox}
      className={className}
      data-glyph={glyph}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {data.paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

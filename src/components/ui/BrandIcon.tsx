import type { SocialId } from "@/data/portfolio";
import { socialGlyphs } from "@/lib/tech-glyphs";

type BrandIconProps = {
  name: SocialId;
  className?: string;
};

/** Brand glyph for the four social profiles (embedded SVG paths, no icon font). */
export function BrandIcon({ name, className }: BrandIconProps) {
  const glyph = socialGlyphs[name];

  return (
    <svg
      viewBox={glyph.viewBox}
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {glyph.paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

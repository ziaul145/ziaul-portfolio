/**
 * Fixed, decorative backdrop: four soft pastel orbs drifting slowly behind
 * the frosted glass surfaces, with a fine grain layer for a printed feel.
 * Purely CSS-driven so it works without JavaScript and can be paused by
 * `prefers-reduced-motion`.
 */
export function Atmosphere() {
  return (
    <div className="atmo" aria-hidden="true">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="orb orb-4" />
      <div className="grain" />
    </div>
  );
}

export function GridBackground() {
  return (
    <div
      aria-hidden="true"
      data-testid="fixed-grid-bg"
      className="fixed-royal-grid pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Dot 1: travels horizontally along y = 176px (44 * 4) */}
      <span data-testid="grid-dot-h1" className="grid-dot grid-dot-h-ltr top-[176px] left-0" />
      {/* Dot 2: travels horizontally along y = 484px (44 * 11) */}
      <span data-testid="grid-dot-h2" className="grid-dot grid-dot-h-rtl top-[484px] left-0" />
      {/* Dot 3: travels vertically along x = 176px (44 * 4) */}
      <span
        data-testid="grid-dot-v1"
        className="grid-dot grid-dot-v-ttb left-[176px] top-0 hidden sm:block"
      />
      {/* Dot 4: travels vertically along x = 880px (44 * 20) / 1232px (44 * 28) */}
      <span
        data-testid="grid-dot-v2"
        className="grid-dot grid-dot-v-btt left-[880px] top-0 hidden lg:block xl:left-[1232px]"
      />
    </div>
  );
}

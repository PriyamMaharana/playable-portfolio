'use client';

// Removed walls as they are now integrated into ServerRacks as "recessed bays"
export const WallsAndGlass = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 perspective-1000">
      {/* Environmental Bloom / Glass Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 mix-blend-screen opacity-20 z-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,229,255,0.05)_100%)] mix-blend-overlay opacity-50 z-50" />
    </div>
  );
};

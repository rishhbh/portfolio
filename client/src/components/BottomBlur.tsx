const BLUR_STEPS = [
  { blur: 'blur(1px)', mask: 'linear-gradient(to bottom, transparent 0%, #000 35%)' },
  { blur: 'blur(2px)', mask: 'linear-gradient(to bottom, transparent 22%, #000 58%)' },
  { blur: 'blur(4px)', mask: 'linear-gradient(to bottom, transparent 45%, #000 80%)' },
  { blur: 'blur(6px)', mask: 'linear-gradient(to bottom, transparent 65%, #000 100%)' },
] as const;

export function BottomBlur() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 bottom-0 z-[18] pointer-events-none"
      style={{
        height: 'calc(clamp(3.5rem, 8vh, 5.5rem) + env(safe-area-inset-bottom, 0px))',
      }}
    >
      {BLUR_STEPS.map(({ blur, mask }) => (
        <div
          key={blur}
          className="absolute inset-0"
          style={{
            backdropFilter: blur,
            WebkitBackdropFilter: blur,
            maskImage: mask,
            WebkitMaskImage: mask,
          }}
        />
      ))}
    </div>
  );
}

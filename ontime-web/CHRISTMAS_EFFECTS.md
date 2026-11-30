# Christmas Effects Guide

This file lists all Christmas-related components so you can easily disable or re-enable them after the holiday season.

## Quick Disable (Recommended)

Open `app/layout.tsx` and comment out `<ChristmasVibe />` and `<Snowfall />`:

```tsx
<body className="antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col">
  {/* <ChristmasVibe /> */}
  {/* <Snowfall /> */}
  {children}
</body>
```

(Optionally, you can also comment out their imports at the top of `app/layout.tsx`.)

## Christmas-Related Files

- `components/Snowfall.tsx` — Canvas-based falling snow overlay.
- `components/ChristmasLights.tsx` — Twinkling top fairy lights and dismissible holiday greeting banner (`ChristmasVibe`).
- `app/layout.tsx` — Imports and renders `<ChristmasVibe />` and `<Snowfall />`.

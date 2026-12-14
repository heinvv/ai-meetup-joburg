const LOGO_ARTWORK = {
  horizontal: { width: 254.6, height: 80, clearSpace: 28 },
  mark: { width: 64, height: 64, clearSpace: 21 },
};

export type LogoLayout = keyof typeof LOGO_ARTWORK;

export function paddedLogoBox(layout: LogoLayout, artworkHeight: number) {
  const artwork = LOGO_ARTWORK[layout];
  const scale = artworkHeight / artwork.height;
  return {
    width: (artwork.width + artwork.clearSpace * 2) * scale,
    height: (artwork.height + artwork.clearSpace * 2) * scale,
    clearSpace: artwork.clearSpace * scale,
  };
}

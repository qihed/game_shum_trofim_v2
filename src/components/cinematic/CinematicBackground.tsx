type Variant = 'hero' | 'game'

export function CinematicBackground({ variant = 'game' }: { variant?: Variant }) {
  return (
    <div className={`cinematicBg cinematicBg--${variant}`} aria-hidden="true">
      <div className="cinematicBg__base" />
      <div className="cinematicBg__spotlight" />
      <div className="cinematicBg__beam" />
      <div className="cinematicBg__beamHaze" />
      <div className="cinematicBg__beamDust" />
      <div className="cinematicBg__glow cinematicBg__glow--warm" />
      <div className="cinematicBg__glow cinematicBg__glow--cool" />
      <div className="cinematicBg__scratches" />
      <div className="cinematicBg__vignette" />
      <div className="cinematicBg__grain" />
      <div className="cinematicBg__grain cinematicBg__grain--fine" />
      <div className="cinematicBg__dust" />
    </div>
  )
}

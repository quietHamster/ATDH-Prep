// Official-style drawing tokens: thin black line art, dotted hidden lines,
// gray answer panels, gray shaded faces. Tuned as a look-alike of the ADA practice
// booklet's style only; no artwork or items are copied from it.

export interface DrawStyle {
  ink: string;
  /** Visible edge width, px. */
  lineWidth: number;
  /** Hidden edge width, px (dots are this wide). */
  hiddenWidth: number;
  /** 'dots' = round dots; 'dashes' = short dashes. */
  hiddenPattern: 'dots' | 'dashes';
  /** Centre-to-centre spacing of hidden dots/dashes, px. */
  hiddenPitch: number;
  /** Gray of shaded faces (Spatial Relations). */
  shadeFill: string;
  /** Gray answer/figure panels. */
  panelFill: string;
  /** Unshaded faces of a solid drawn on a gray panel. */
  paperFill: string;
  panelRadius: number;
  /** Divider lines of the Top/Front/End layout. */
  dividerWidth: number;
  font: string;
  labelSize: number;
}

export const ADA_STYLE: DrawStyle = {
  ink: '#000',
  lineWidth: 1.4,
  hiddenWidth: 1.6,
  hiddenPattern: 'dots',
  hiddenPitch: 3.5,
  shadeFill: '#a8a8a8',
  panelFill: '#e3e3e3',
  paperFill: '#fff',
  panelRadius: 0,
  dividerWidth: 1,
  font: 'Arial, Helvetica, sans-serif',
  labelSize: 11,
};

export function hiddenDash(s: DrawStyle): string {
  // Round caps add half a width at each end, so a near-zero dash renders as a dot.
  if (s.hiddenPattern === 'dots') return `0.01 ${(s.hiddenPitch - 0.01).toFixed(2)}`;
  const dash = s.hiddenPitch * 0.55;
  return `${dash.toFixed(2)} ${(s.hiddenPitch * 2 - dash).toFixed(2)}`;
}

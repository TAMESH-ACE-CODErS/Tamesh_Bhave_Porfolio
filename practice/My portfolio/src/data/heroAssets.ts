/**
 * Hero portrait manifest — canonical files only.
 *   public/images/portraits/1wb.png, 2wb.png, 3wb.png   ← background-free
 *   public/images/portraits/1.jpg, 2.jpg, 3.png         ← support / full-frame
 */

export interface PortraitAsset {
  id: string;
  label: string;
  code: string;
  accent: string;
  /** Background-free cut-outs, tried in order. */
  cutout: string[];
  /** Full-frame support photos used for the studio backdrop / fallback. */
  support: string[];
}

const DIR = '/images/portraits';

export const PORTRAITS: PortraitAsset[] = [
  { id: '1', label: 'Portrait 01', code: '1wb', accent: '#c8a15a', cutout: [`${DIR}/1wb.png`], support: [`${DIR}/1.jpg`] },
  { id: '2', label: 'Portrait 02', code: '2wb', accent: '#8fa6c4', cutout: [`${DIR}/2wb.png`], support: [`${DIR}/2.jpg`] },
  { id: '3', label: 'Portrait 03', code: '3wb', accent: '#b98f8f', cutout: [`${DIR}/3wb.png`], support: [`${DIR}/3.png`] },
];

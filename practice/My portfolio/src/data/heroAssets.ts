/**
 * Hero portrait manifest.
 *
 * Canonical files (preferred, keep clean as the folder is pruned):
 *   public/images/portraits/1wb.png, 2wb.png, 3wb.png   ← background-free
 *   public/images/portraits/1.jpg, 2.jpg, 3.png         ← support / full-frame
 *
 * Legacy names are accepted as fallbacks so nothing breaks while assets are
 * being reorganised:
 *   portrait-1wb.png … portrait-3wb.png
 *   portrait-1.jpg … portrait-3.png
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

function cutouts(n: number, ext: 'png' | 'jpg' = 'png'): string[] {
  return [`${DIR}/${n}wb.${ext}`, `${DIR}/portrait-${n}wb.${ext}`];
}

function supports(n: number, exts: string[]): string[] {
  return exts.flatMap((ext) => [`${DIR}/${n}.${ext}`, `${DIR}/portrait-${n}.${ext}`]);
}

export const PORTRAITS: PortraitAsset[] = [
  {
    id: '1',
    label: 'Portrait 01',
    code: '1wb',
    accent: '#c8a15a',
    cutout: [...cutouts(1), `${DIR}/portrait-1wb.png`],
    support: supports(1, ['jpg', 'png', 'webp']),
  },
  {
    id: '2',
    label: 'Portrait 02',
    code: '2wb',
    accent: '#8fa6c4',
    cutout: [...cutouts(2), `${DIR}/portrait-2wb.png`],
    support: supports(2, ['jpg', 'png', 'webp']),
  },
  {
    id: '3',
    label: 'Portrait 03',
    code: '3wb',
    accent: '#b98f8f',
    cutout: [...cutouts(3), `${DIR}/portrait-3wb.png`],
    support: supports(3, ['jpg', 'png', 'webp']),
  },
];

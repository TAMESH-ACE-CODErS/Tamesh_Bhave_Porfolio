import {
  siCodechef,
  siDevdotto,
  siGeeksforgeeks,
  siGithub,
  siHackerrank,
  siHashnode,
  siInstagram,
  siLeetcode,
  siLinkedin,
  siPeerlist,
  siProducthunt,
  siStackoverflow,
  siSubstack,
  siYoutube,
  type SimpleIcon,
} from 'simple-icons';

const ICONS: Record<string, SimpleIcon> = {
  github: siGithub,
  linkedin: siLinkedin,
  peerlist: siPeerlist,
  producthunt: siProducthunt,
  youtube: siYoutube,
  substack: siSubstack,
  devto: siDevdotto,
  hashnode: siHashnode,
  stackoverflow: siStackoverflow,
  instagram: siInstagram,
  leetcode: siLeetcode,
  hackerrank: siHackerrank,
  codechef: siCodechef,
  geeksforgeeks: siGeeksforgeeks,
};

function isVeryDark(hex: string): boolean {
  const value = hex.replace('#', '');
  if (value.length !== 6) return false;
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.28;
}

export function SocialMark({ id, size = 18 }: { id: string; size?: number }) {
  const icon = ICONS[id];
  if (!icon) return null;
  const color = isVeryDark(icon.hex) ? 'var(--text)' : `#${icon.hex}`;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" style={{ color, flexShrink: 0 }}>
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}

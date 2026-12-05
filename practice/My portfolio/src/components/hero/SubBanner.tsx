const ITEMS = [
  '21',
  'B.TECH CSE',
  'FULL-STACK & AI ARCHITECT',
  'DESIGNER',
  'ENTREPRENEUR',
  'IIT-B E-SUMMIT TOP 8',
  '150+ LEETCODE',
];

export default function SubBanner() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="mt-10 overflow-hidden border-y py-4" style={{ borderColor: 'var(--border)' }}>
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={`${t}-${i}`} className="font-display text-2xl">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';

const STREAM = [
  'Full-Stack & Applied AI Systems',
  'Real-Time OpenCV & MediaPipe Pipelines',
  'Interactive 3D Web Architecture',
  'High-Velocity Product Execution',
  'Co-Building AI Automation',
];

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const pad = (n: number) => String(n).padStart(2, '0');

function formatTime(d: Date): string {
  const h24 = d.getHours();
  const h12 = h24 % 12 || 12;
  return `${pad(h12)}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${h24 >= 12 ? 'PM' : 'AM'}`;
}

function formatDate(d: Date): string {
  return `${WEEKDAYS[d.getDay()]} • ${pad(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Isolated 1-second clock. Only this strip re-renders on each tick, so the
 * hero, portrait and 3D scene never re-render from the clock.
 */
function LiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2 font-telemetry text-[9px] uppercase tracking-[0.16em] sm:text-[10px]">
      <time dateTime={now.toISOString()} className="flex items-center gap-1.5 tabular-nums" style={{ color: 'var(--text)' }}>
        <span aria-hidden className="h-1 w-1 rounded-full" style={{ background: 'var(--accent)', boxShadow: '0 0 6px var(--accent)' }} />
        {formatTime(now)}
      </time>
      <span className="tabular-nums" style={{ color: 'var(--muted)' }}>{formatDate(now)}</span>
    </div>
  );
}

/**
 * Two-tier telemetry strip under the hero portrait:
 * 1) live 12-hour clock + date, 2) left-to-right laser work/passion stream.
 */
export default function PortraitTelemetry() {
  return (
    <div className="mt-3 w-full border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
      <LiveClock />

      <div className="relative overflow-hidden border-t" style={{ borderColor: 'var(--border)' }} aria-label="Work, passion and craft stream">
        {/* Laser-beam accent line */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', opacity: 0.8 }} />

        <div
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)',
          }}
        >
          <div className="laser-stream flex w-max items-center py-2">
            {[0, 1].map((set) => (
              <div key={set} className="flex items-center gap-6 pr-6" aria-hidden={set > 0}>
                {STREAM.map((item) => (
                  <span key={`${set}-${item}`} className="flex items-center gap-6 whitespace-nowrap font-telemetry text-[8px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
                    {item}
                    <span aria-hidden style={{ color: 'var(--accent)' }}>◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

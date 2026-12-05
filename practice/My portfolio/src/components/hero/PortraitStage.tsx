import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { FaceCameraStage } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import Modal from '../ui/Modal';
import { openBodyCompanion } from './BodyCompanion';

type Stage = 'flip' | 'face' | 'body' | 'inspect';

interface PhotoEntry {
  src: string;
  bgFree: boolean;
  key: string;
}

const PHOTO_LIBRARY: PhotoEntry[] = [
  { src: '/images/portraits/portrait-1wb.png', bgFree: true, key: 'portrait-1' },
  { src: '/images/portraits/portrait-2wb.png', bgFree: true, key: 'portrait-2' },
  { src: '/images/portraits/portrait-3wb.png', bgFree: true, key: 'portrait-3' },
  { src: '/images/portraits/portrait-1.jpg', bgFree: false, key: 'portrait-1' },
  { src: '/images/portraits/portrait-2.jpg', bgFree: false, key: 'portrait-2' },
  { src: '/images/portraits/portrait-3.png', bgFree: false, key: 'portrait-3' },
];

const promptStyle = {
  background: 'var(--card)',
  borderColor: 'var(--border)',
  color: 'var(--text)',
} as const;

export default function PortraitStage() {
  const [stage, setStage] = useState<Stage>('flip');
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [tab, setTab] = useState<'photos' | 'face' | 'body'>('face');
  const didDrag = useRef(false);
  const flipLock = useRef(false);

  useEffect(() => {
    if (stage !== 'flip' || flipping) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % PHOTO_LIBRARY.length), 2500);
    return () => window.clearInterval(t);
  }, [stage, flipping]);

  const photo = PHOTO_LIBRARY[index];

  const triggerFlip = (next = true) => {
    if (flipLock.current) return;
    flipLock.current = true;
    setFlipping(true);
    window.setTimeout(() => {
      if (next) setIndex((i) => (i + 1) % PHOTO_LIBRARY.length);
      setFlipping(false);
      flipLock.current = false;
    }, 700);
  };

  const goFace = () => setStage('face');
  const goBody = () => setStage('body');
  const openInspect = () => setStage('inspect');
  const goFlip = () => setStage('flip');

  const cycleMode = () => {
    if (stage === 'flip') setStage('face');
    else if (stage === 'face') setStage('body');
    else if (stage === 'body') setStage('flip');
  };

  const onPhotoClick = () => {
    if (didDrag.current) {
      didDrag.current = false;
      return;
    }
    cycleMode();
  };

  const onPhotoPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    didDrag.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPhotoPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    if (Math.abs(dx) > 45) {
      didDrag.current = true;
      triggerFlip(true);
    }
  };

  const onPhotoHover = () => {
    triggerFlip(true);
  };

  const prompt = (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
      <motion.div
        className="px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] border pointer-events-auto"
        style={promptStyle}
        animate={{ opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Tap: Photo → Face 3D → Body 3D · Drag to coin-toss
      </motion.div>
    </div>
  );

  if (stage === 'flip') {
    return (
      <div className="relative h-[26rem] w-full max-w-md mx-auto">
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl border cursor-grab active:cursor-grabbing"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
          onPointerDown={onPhotoPointerDown}
          onPointerUp={onPhotoPointerUp}
          onMouseEnter={onPhotoHover}
          onClick={onPhotoClick}
        >
          <motion.div
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d', background: 'var(--bg-elev)' }}
            animate={flipping ? { rotateY: [0, 180, 360] } : { rotateY: [0, 8, 0, -8, 0] }}
            transition={flipping ? { duration: 0.9, ease: 'easeInOut' } : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            onAnimationComplete={() => setFlipping(false)}
          >
            <motion.img
              key={photo.src}
              src={photo.src}
              alt={`Tamesh Bhave — portrait ${photo.key}`}
              className="absolute inset-0 h-full w-full object-contain"
              style={{ background: photo.bgFree ? 'transparent' : 'var(--bg-elev)' }}
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
              draggable={false}
            />
          </motion.div>
          <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px var(--border)' }} />
        </div>
        {prompt}
      </div>
    );
  }

  if (stage === 'face') {
    return (
      <div className="space-y-4">
        <div
          className="relative rounded-3xl border overflow-hidden"
          style={{ background: 'var(--card)', borderColor: 'var(--border)', height: 420 }}
        >
          <img
            src={photo.src}
            alt="Tamesh Bhave — 3D face"
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 h-[420px]">
            <FaceCameraStage />
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={goBody}
            className="px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] border"
            style={promptStyle}
          >
            Deploy Full-Body Model
          </button>
          <button
            type="button"
            onClick={openInspect}
            className="px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] border"
            style={promptStyle}
          >
            Open 3D Inspection
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'body') {
    return (
      <div className="space-y-4">
        <div
          className="relative rounded-3xl border overflow-hidden"
          style={{ background: 'var(--card)', borderColor: 'var(--border)', height: 420 }}
        >
          <div className="absolute inset-0 h-[420px]">
            <BodyCameraStage />
          </div>
        </div>
        <p className="text-xs text-center" style={{ color: 'var(--muted)' }}>
          Drag to orbit · Scroll to rotate (down = clockwise, up = counter-clockwise). Fast scroll warps to the end.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button type="button" onClick={goFlip} className="px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] border" style={promptStyle}>
            Back to Photos
          </button>
          <button type="button" onClick={openInspect} className="px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] border" style={promptStyle}>
            Open Inspection
          </button>
          <button type="button" onClick={openBodyCompanion} className="px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] border" style={promptStyle}>
            Launch Body Companion
          </button>
        </div>
      </div>
    );
  }

  return (
    <Modal open={stage === 'inspect'} onClose={() => setStage('face')}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-2xl">3D Inspection</h3>
        <button type="button" onClick={() => setStage('face')} className="text-xs uppercase tracking-[0.2em]">
          Close
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {(['photos', 'face', 'body'] as const).map((tabKey) => (
          <button
            key={tabKey}
            type="button"
            onClick={() => setTab(tabKey)}
            className="px-3 py-2 rounded-xl border text-xs uppercase tracking-widest"
            style={{
              background: tab === tabKey ? 'var(--accent-soft)' : 'transparent',
              borderColor: tab === tabKey ? 'var(--accent)' : 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {tabKey === 'photos' ? 'Photos' : tabKey === 'face' ? 'Face 3D' : 'Body 3D'}
          </button>
        ))}
      </div>
      {tab === 'photos' && (
        <div className="grid grid-cols-3 gap-3">
          {PHOTO_LIBRARY.map((p) => (
            <img key={p.src} src={p.src} alt={`Tamesh Bhave — photo ${p.key}`} className="w-full h-40 object-cover rounded-xl" />
          ))}
        </div>
      )}
      {tab === 'face' && (
        <div className="h-[420px] rounded-2xl border" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)' }}>
          <FaceCameraStage />
        </div>
      )}
      {tab === 'body' && (
        <div className="h-[420px] rounded-2xl border" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)' }}>
          <BodyCameraStage />
        </div>
      )}
    </Modal>
  );
}

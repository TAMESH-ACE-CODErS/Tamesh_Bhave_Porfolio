import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaceCameraStage, LENS_RADIUS } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import Modal from '../ui/Modal';

const PORTRAIT_IMAGES = [
  '/images/portraits/portrait-1.jpeg',
  '/images/portraits/portrait-2.jpeg',
  '/images/portraits/portrait-3.png',
];

type Stage = 'flip' | 'face' | 'body' | 'inspect';

export default function PortraitStage() {
  const [stage, setStage] = useState<Stage>('flip');
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<'photos' | 'face' | 'body'>('face');

  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % PORTRAIT_IMAGES.length), 2500);
    return () => window.clearInterval(t);
  }, []);

  const goFace = () => setStage('face');
  const goBody = () => setStage('body');
  const openInspect = () => setStage('inspect');

  const promptStyle = {
    background: 'var(--card)',
    borderColor: 'var(--border)',
    color: 'var(--text)',
  } as const;

  if (stage === 'flip') {
    return (
      <div className="relative h-[26rem] w-full max-w-md mx-auto">
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl border"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        >
          {PORTRAIT_IMAGES.map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt={`Tamesh Bhave — portrait ${i + 1}`}
              className="absolute inset-0 h-full w-full object-cover"
              initial={false}
              animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.06 }}
              transition={{ duration: 0.8 }}
            />
          ))}
        </div>
        <motion.button
          type="button"
          onClick={goFace}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em]"
          style={promptStyle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Tap portrait to deploy 3D Face Architect
        </motion.button>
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
            src={PORTRAIT_IMAGES[index % PORTRAIT_IMAGES.length]}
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
          Scroll to rotate — clockwise down, counter-clockwise up. Fast scroll warps to the end.
        </p>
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
          {PORTRAIT_IMAGES.map((src, i) => (
            <img key={src} src={src} alt={`Tamesh Bhave — photo ${i + 1}`} className="w-full h-40 object-cover rounded-xl" />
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

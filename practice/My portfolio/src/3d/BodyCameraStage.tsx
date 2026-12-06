import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../theme/ThemeContext';
import { cloneScene } from './cloneScene';

export type BodyAction = 'idle' | 'wave' | 'salute';

function BodyRig({ action = 'idle' }: { action?: BodyAction }) {
  const gltf = useGLTF('/models/body-textured.glb');
  const scene = useMemo(() => cloneScene(gltf.scene), [gltf.scene]);
  const groupRef = useRef<THREE.Group>(null);
  const basePos = useRef(new THREE.Vector3());
  const rot = useRef(0);
  const targetRot = useRef(typeof window !== 'undefined' ? window.scrollY * 0.0045 : 0);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const bbox = useMemo(() => {
    const box = new THREE.Box3();
    box.setFromObject(scene);
    return box;
  }, [scene]);

  useEffect(() => {
    const g = groupRef.current;
    if (!g || bbox.isEmpty()) return;
    const size = new THREE.Vector3();
    bbox.getSize(size);
    const center = new THREE.Vector3();
    bbox.getCenter(center);
    const scale = 2.3 / Math.max(size.x, size.y, size.z, 1e-6);
    g.scale.setScalar(scale);
    g.position.copy(center).multiplyScalar(-scale);
    basePos.current.copy(g.position);
  }, [bbox]);

  useEffect(() => {
    const onScroll = () => {
      // Absolute scroll depth => scroll down rotates clockwise, scroll up
      // rotates counter-clockwise, and the pose survives remounts.
      targetRot.current = window.scrollY * 0.0045;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    rot.current += (targetRot.current - rot.current) * 0.08;
    g.rotation.y = rot.current;

    const t = state.clock.elapsedTime;
    // Idle breathing; hooks for future actions.
    const wave = action === 'wave' ? Math.sin(t * 5) * 0.08 : 0;
    const salute = action === 'salute' ? Math.min(1, t * 0.5) * 0.15 : 0;
    g.position.y = basePos.current.y + Math.sin(t * 1.1) * 0.03 + wave;
    g.rotation.z = salute;
  });

  return (
    <>
      <ambientLight intensity={isLight ? 0.9 : 0.65} />
      <directionalLight position={[3, 4, 3]} intensity={isLight ? 2.0 : 1.2} />
      <directionalLight position={[-3, -2, -3]} intensity={isLight ? 1.2 : 0.7} color={isLight ? '#1d4ed8' : '#c8a15a'} />
      <directionalLight position={[0, 2, -4]} intensity={isLight ? 0.7 : 0.45} />
      <group ref={groupRef}>
        <primitive object={scene} />
      </group>
    </>
  );
}

export function BodyCameraStage({
  action = 'idle',
  compact = false,
  active = true,
  enableZoom = true,
  minDistance,
  maxDistance,
}: {
  action?: BodyAction;
  compact?: boolean;
  /** Pause the render loop while the canvas is offscreen. */
  active?: boolean;
  enableZoom?: boolean;
  minDistance?: number;
  maxDistance?: number;
}) {
  const dist = compact ? 2.2 : 1.85;
  return (
    <Canvas
      camera={{ position: [0, 0.2, dist], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      frameloop={active ? 'always' : 'never'}
      style={{ touchAction: 'none', background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <BodyRig action={action} />
        <OrbitControls
          enablePan={false}
          enableZoom={enableZoom}
          enableDamping
          dampingFactor={0.08}
          minDistance={minDistance ?? (compact ? 1.4 : 1.2)}
          maxDistance={maxDistance ?? (compact ? 3.4 : 3.2)}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Suspense>
    </Canvas>
  );
}

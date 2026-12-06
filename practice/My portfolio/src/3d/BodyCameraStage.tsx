import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme, type Theme } from '../theme/ThemeContext';
import { cloneScene } from './cloneScene';

export type BodyAction = 'idle' | 'wave' | 'salute';

/** Height the full-body study is normalised to, in world units. */
const BODY_HEIGHT = 3.0;

function fitCameraToHeight(camera: THREE.Camera, height: number, padding = 1.24): number {
  const perspective = camera as THREE.PerspectiveCamera;
  const vFov = (perspective.fov * Math.PI) / 180;
  const distance = (height / 2) / Math.tan(vFov / 2) * padding;
  perspective.position.set(0, 0, distance);
  perspective.lookAt(0, 0, 0);
  perspective.updateProjectionMatrix();
  return distance;
}

function BodyRig({ action = 'idle', theme }: { action?: BodyAction; theme: Theme }) {
  const gltf = useGLTF('/models/body.glb');
  const scene = useMemo(() => cloneScene(gltf.scene), [gltf.scene]);
  const groupRef = useRef<THREE.Group>(null);
  const basePos = useRef(new THREE.Vector3());
  const rot = useRef(0);
  const targetRot = useRef(typeof window !== 'undefined' ? window.scrollY * 0.0035 : 0);
  const { camera } = useThree();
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
    // Normalise on the vertical axis so the head receives the same padding as
    // the feet — the previous max-dimension fit cropped the crown.
    const scale = BODY_HEIGHT / Math.max(size.y, 1e-6);
    g.scale.setScalar(scale);
    g.position.copy(center).multiplyScalar(-scale);
    basePos.current.copy(g.position);
    // Fit the camera to the normalised height so the whole figure is visible (head + feet never cropped).
    fitCameraToHeight(camera, BODY_HEIGHT, 1.3);
  }, [bbox, camera]);

  useEffect(() => {
    const onScroll = () => {
      // Absolute scroll depth => scroll down rotates clockwise, scroll up
      // rotates counter-clockwise, and the pose survives remounts.
      targetRot.current = window.scrollY * 0.0035;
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
      <directionalLight position={[-3, -2, -3]} intensity={isLight ? 1.2 : 0.7} color={isLight ? '#6d28d9' : '#c8a15a'} />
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
  controls = true,
  active = true,
  enableZoom = true,
  minDistance,
  maxDistance,
}: {
  action?: BodyAction;
  compact?: boolean;
  /** Disable orbit controls for the scroll-following companion. */
  controls?: boolean;
  /** Pause the render loop while the canvas is offscreen. */
  active?: boolean;
  enableZoom?: boolean;
  minDistance?: number;
  maxDistance?: number;
}) {
  // Theme crosses into the canvas as a prop (separate R3F reconciler).
  const { theme } = useTheme();
  return (
    <Canvas
      camera={{ position: [0, 0, 4.7], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      dpr={compact ? [1, 1.5] : [1, 2]}
      frameloop={active ? 'always' : 'never'}
      style={{ touchAction: controls ? 'none' : 'pan-y', background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <BodyRig action={action} theme={theme} />
        {controls && (
          <OrbitControls
            enablePan={false}
            enableZoom={enableZoom}
            enableDamping
            dampingFactor={0.08}
            minDistance={minDistance ?? 2.6}
            maxDistance={maxDistance ?? 8}
            minPolarAngle={Math.PI / 3.2}
            maxPolarAngle={Math.PI / 1.7}
          />
        )}
      </Suspense>
    </Canvas>
  );
}

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../theme/ThemeContext';

function BodyRig() {
  const gltf = useGLTF('/models/body-textured.glb');
  const scene = gltf.scene;
  const groupRef = useRef<THREE.Group>(null);
  const rot = useRef(0);
  const lastY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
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
    const scale = 2.4 / Math.max(size.x, size.y, size.z, 1e-6);
    g.scale.setScalar(scale);
    g.position.copy(center).multiplyScalar(-scale);
  }, [bbox]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      lastY.current = y;
      if (dy > 1.2) rot.current += 0.005;
      if (dy < -1.2) rot.current -= 0.005;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 60 && dy > 30) {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame(() => {
    const g = groupRef.current;
    if (g) {
      g.rotation.y = rot.current;
      g.position.y = Math.sin(performance.now() * 0.0012) * 0.05;
    }
  });

  return (
    <>
      <ambientLight intensity={isLight ? 0.85 : 0.65} />
      <directionalLight position={[3, 4, 3]} intensity={isLight ? 2.0 : 1.2} />
      <directionalLight position={[-3, -2, -3]} intensity={isLight ? 1.3 : 0.7} color={isLight ? '#1d4ed8' : '#c8a15a'} />
      <group ref={groupRef}>
        <primitive object={scene} />
      </group>
    </>
  );
}

export function BodyCameraStage() {
  return (
    <Canvas camera={{ position: [0, 0.2, 1.6], fov: 40 }} gl={{ antialias: true }} dpr={[1, 2]}>
      <BodyRig />
    </Canvas>
  );
}

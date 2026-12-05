import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function BodyRig() {
  const gltf = useGLTF('/models/body-textured.glb');
  const scene = gltf.scene;
  const rot = useRef(0);
  const lastY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);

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
    scene.rotation.y = rot.current;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 3]} intensity={1.2} />
      <primitive object={scene} />
    </>
  );
}

export function BodyCameraStage() {
  return (
    <Canvas camera={{ position: [0, 0.2, 1.5], fov: 40 }} gl={{ antialias: true }} dpr={[1, 2]}>
      <BodyRig />
    </Canvas>
  );
}

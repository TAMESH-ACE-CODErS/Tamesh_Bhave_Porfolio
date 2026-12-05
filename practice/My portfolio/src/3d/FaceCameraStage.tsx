import { Component, useEffect, useMemo, useRef, useState, type ErrorInfo, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../theme/ThemeContext';

export const LENS_RADIUS = 0.0575;

class FaceErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    /* graceful fallback engaged */
  }

  render(): ReactNode {
    if (this.state.failed) {
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-xs uppercase tracking-[0.2em] px-6 text-center" style={{ color: 'var(--muted)' }}>
            3D engine unavailable — fallback view engaged
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function FaceRig() {
  const gltf = useGLTF('/models/face-textured.glb');
  const rawGltf = useGLTF('/models/face-raw.glb');
  const scene = gltf.scene;
  const groupRef = useRef<THREE.Group>(null);
  const rawRef = useRef<THREE.Object3D | null>(null);
  const hoverRef = useRef<THREE.Vector3 | null>(null);
  const [hover, setHover] = useState<THREE.Vector3 | null>(null);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const bbox = useMemo(() => {
    const box = new THREE.Box3();
    box.setFromObject(scene);
    return box;
  }, [scene]);

  useEffect(() => {
    const visit = (o: THREE.Object3D, assign: (m: THREE.Mesh) => void) => {
      if (o instanceof THREE.Mesh) assign(o);
      o.children.forEach((c) => visit(c, assign));
    };
    visit(scene, (m) => {
      if (!rawRef.current && (m.material as THREE.Material)?.type === 'MeshNormalMaterial') rawRef.current = m;
    });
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
    if (rawRef.current) rawRef.current.visible = hover !== null;
  }, [hover]);

  useFrame((state) => {
    const camera = state.camera;
    state.raycaster.setFromCamera(state.pointer, camera);
    const hits = state.raycaster.intersectObject(scene, true);
    const hit = hits.find((h) => (h.object as THREE.Mesh).material instanceof THREE.MeshStandardMaterial) ?? null;
    const point = hit ? hit.point.clone() : null;
    const current = hoverRef.current;
    if (point && (!current || point.distanceTo(current) > 0.0008)) {
      hoverRef.current = point;
      setHover(point);
    } else if (!point && current) {
      hoverRef.current = null;
      setHover(null);
    }

    const g = groupRef.current;
    if (g) {
      g.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.035;
      g.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.012;
    }
  });

  return (
    <>
      <ambientLight intensity={isLight ? 0.9 : 0.55} />
      <directionalLight position={[4, 4, 4]} intensity={isLight ? 2.2 : 1.4} />
      <directionalLight position={[-4, -2, -2]} intensity={isLight ? 1.4 : 0.9} color={isLight ? '#1d4ed8' : '#c8a15a'} />
      <directionalLight position={[0, 2, -4]} intensity={isLight ? 0.8 : 0.6} />
      <group ref={groupRef}>
        <primitive object={scene} />
      </group>
      {rawGltf && <primitive object={rawGltf.scene} />}
      {hover && (
        <mesh position={hover} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[LENS_RADIUS, 64]} />
          <meshBasicMaterial color={isLight ? '#b45309' : '#c8a15a'} transparent opacity={0.85} depthWrite={false} />
        </mesh>
      )}
      {hover && (
        <mesh position={hover} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[LENS_RADIUS, LENS_RADIUS + 0.012, 64]} />
          <meshBasicMaterial color={isLight ? '#0f172a' : '#eceae6'} transparent opacity={0.95} depthWrite={false} />
        </mesh>
      )}
    </>
  );
}

export function FaceCameraStage() {
  return (
    <FaceErrorBoundary>
      <Canvas camera={{ position: [0, 0.15, 3.4], fov: 40 }} gl={{ antialias: true }} dpr={[1, 2]}>
        <FaceRig />
      </Canvas>
    </FaceErrorBoundary>
  );
}

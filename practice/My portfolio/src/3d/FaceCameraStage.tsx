import { Component, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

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
  const rawRef = useRef<THREE.Object3D | null>(null);
  const hoverRef = useRef<THREE.Vector3 | null>(null);
  const [hover, setHover] = useState<THREE.Vector3 | null>(null);

  useEffect(() => {
    const visit = (o: THREE.Object3D, assign: (m: THREE.Mesh) => void) => {
      if (o instanceof THREE.Mesh) assign(o);
      o.children.forEach((c) => visit(c, assign));
    };
    visit(scene, (m) => {
      if (!rawRef.current && m.material instanceof THREE.MeshNormalMaterial) rawRef.current = m;
    });
  }, [scene]);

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
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 4, 4]} intensity={1.4} />
      <primitive object={scene} />
      {rawGltf && <primitive object={rawGltf.scene} />}
      {hover && (
        <mesh position={hover} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[LENS_RADIUS, 64]} />
          <meshBasicMaterial color="#c8a15a" transparent opacity={0.8} depthWrite={false} />
        </mesh>
      )}
      {hover && (
        <mesh position={hover} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[LENS_RADIUS, LENS_RADIUS + 0.012, 64]} />
          <meshBasicMaterial color="#eceae6" transparent opacity={0.95} depthWrite={false} />
        </mesh>
      )}
    </>
  );
}

export function FaceCameraStage() {
  return (
    <FaceErrorBoundary>
      <Canvas camera={{ position: [0, 0, 1], fov: 40 }} gl={{ antialias: true }} dpr={[1, 2]}>
        <FaceRig />
      </Canvas>
    </FaceErrorBoundary>
  );
}

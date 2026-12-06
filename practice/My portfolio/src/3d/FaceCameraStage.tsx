import { Component, Suspense, useEffect, useMemo, useRef, useState, type ErrorInfo, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../theme/ThemeContext';
import { cloneScene } from './cloneScene';

export const LENS_PX = 115;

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

function normalizeToFace(root: THREE.Object3D, bbox: THREE.Box3) {
  if (bbox.isEmpty()) return;
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  bbox.getSize(size);
  bbox.getCenter(center);
  const scale = 2.4 / Math.max(size.x, size.y, size.z, 1e-6);
  root.scale.setScalar(scale);
  root.position.copy(center).multiplyScalar(-scale);
}

function FaceRig() {
  const texturedGltf = useGLTF('/models/face-textured.glb');
  const rawGltf = useGLTF('/models/face-raw.glb');
  const textured = useMemo(() => cloneScene(texturedGltf.scene), [texturedGltf.scene]);
  const raw = useMemo(() => cloneScene(rawGltf.scene), [rawGltf.scene]);
  const groupRef = useRef<THREE.Group>(null);
  const rawGroupRef = useRef<THREE.Group>(null);
  const [hover, setHover] = useState<{ point: THREE.Vector3; radius: number } | null>(null);
  const hoverRef = useRef<THREE.Vector3 | null>(null);
  const lensUniforms = useRef({ uLensCenter: { value: new THREE.Vector3() }, uLensRadius: { value: 0 }, uLensOn: { value: 0 } });
  const basePos = useRef(new THREE.Vector3());
  const { theme } = useTheme();
  const { camera, size } = useThree();
  const isLight = theme === 'light';

  const bbox = useMemo(() => {
    const box = new THREE.Box3();
    box.setFromObject(textured);
    return box;
  }, [textured]);

  useEffect(() => {
    if (groupRef.current) normalizeToFace(groupRef.current, bbox);
    if (rawGroupRef.current) normalizeToFace(rawGroupRef.current, bbox);
    if (groupRef.current) basePos.current.copy(groupRef.current.position);
  }, [bbox]);

  useEffect(() => {
    raw.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const m = o as THREE.Mesh;
        const mat = new THREE.MeshBasicMaterial({
          color: isLight ? '#0f172a' : '#c8a15a',
          wireframe: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        });
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uLensCenter = lensUniforms.current.uLensCenter;
          shader.uniforms.uLensRadius = lensUniforms.current.uLensRadius;
          shader.uniforms.uLensOn = lensUniforms.current.uLensOn;
          shader.vertexShader = `varying vec3 vWorldPos;\n${shader.vertexShader}`.replace(
            '#include <worldpos_vertex>',
            `#include <worldpos_vertex>\nvWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
          );
          shader.fragmentShader = `uniform vec3 uLensCenter;\nuniform float uLensRadius;\nuniform float uLensOn;\nvarying vec3 vWorldPos;\n${shader.fragmentShader}`.replace(
            '#include <dithering_fragment>',
            `#include <dithering_fragment>\nif (uLensOn < 0.5 || distance(vWorldPos, uLensCenter) > uLensRadius) discard;`,
          );
        };
        mat.customProgramCacheKey = () => 'lens-wire';
        m.material = mat;
      }
    });
  }, [raw, isLight]);

  useFrame((state) => {
    const g = groupRef.current;
    if (g) {
      const t = state.clock.elapsedTime;
      g.position.set(basePos.current.x + Math.sin(t * 0.5) * 0.012, basePos.current.y + Math.sin(t * 0.9) * 0.035, basePos.current.z);
      g.rotation.y = Math.sin(t * 0.35) * 0.06;
    }
    if (rawGroupRef.current && g) {
      rawGroupRef.current.position.copy(g.position);
      rawGroupRef.current.rotation.copy(g.rotation);
      rawGroupRef.current.scale.copy(g.scale);
    }

    state.raycaster.setFromCamera(state.pointer, camera);
    const hits = state.raycaster.intersectObject(textured, true);
    const hit = hits[0] ?? null;
    const point = hit ? hit.point.clone() : null;
    const current = hoverRef.current;

    if (point) {
      const dist = camera.position.distanceTo(point);
      const vFov = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180);
      const worldH = 2 * Math.tan(vFov / 2) * dist;
      const radius = (LENS_PX / size.height) * worldH * 0.5;
      lensUniforms.current.uLensCenter.value.copy(point);
      lensUniforms.current.uLensRadius.value = radius;
      lensUniforms.current.uLensOn.value = 1;
      if (!current || point.distanceTo(current) > 0.0008 || !hover || Math.abs(hover.radius - radius) > 0.0005) {
        hoverRef.current = point;
        setHover({ point, radius });
      }
    } else {
      lensUniforms.current.uLensOn.value = 0;
      if (current) {
        hoverRef.current = null;
        setHover(null);
      }
    }
  });

  return (
    <>
      <ambientLight intensity={isLight ? 0.95 : 0.55} />
      <directionalLight position={[4, 4, 4]} intensity={isLight ? 2.2 : 1.4} />
      <directionalLight position={[-4, -2, -2]} intensity={isLight ? 1.2 : 0.9} color={isLight ? '#1d4ed8' : '#c8a15a'} />
      <directionalLight position={[0, 2, -4]} intensity={isLight ? 0.8 : 0.6} />
      <group ref={groupRef}>
        <primitive object={textured} />
      </group>
      <group ref={rawGroupRef}>
        <primitive object={raw} />
      </group>
      {hover && (
        <group position={hover.point}>
          <mesh>
            <ringGeometry args={[hover.radius * 0.98, hover.radius, 64]} />
            <meshBasicMaterial color={isLight ? '#0f172a' : '#eceae6'} transparent opacity={0.95} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <mesh>
            <ringGeometry args={[hover.radius, hover.radius + hover.radius * 0.06, 64]} />
            <meshBasicMaterial color={isLight ? '#b45309' : '#c8a15a'} transparent opacity={0.45} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      )}
    </>
  );
}

export function FaceCameraStage({
  active = true,
  enableZoom = true,
  minDistance = 2.2,
  maxDistance = 5.2,
}: {
  active?: boolean;
  enableZoom?: boolean;
  minDistance?: number;
  maxDistance?: number;
}) {
  return (
    <FaceErrorBoundary>
      <Canvas
        camera={{ position: [0, 0.12, 3.1], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        frameloop={active ? 'always' : 'never'}
        style={{ touchAction: 'none', background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <FaceRig />
          <OrbitControls
            enablePan={false}
            enableZoom={enableZoom}
            enableDamping
            dampingFactor={0.08}
            minDistance={minDistance}
            maxDistance={maxDistance}
            minPolarAngle={Math.PI / 3.2}
            maxPolarAngle={Math.PI / 1.75}
          />
        </Suspense>
      </Canvas>
    </FaceErrorBoundary>
  );
}

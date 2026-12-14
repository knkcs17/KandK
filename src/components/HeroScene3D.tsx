import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  SERVICE_DIVISIONS,
  computeOrbitNodePosition,
  type ServiceDivision,
  type ServiceDivisionId,
} from '../utils/servicesData';
import {
  buildFibonacciSpherePoints,
  createBrushedMetalTexture,
  createContactShadowTexture,
  createNodeLabelTexture,
  detectSoftwareWebGl,
} from '../utils/scene3dUtils';

import { getDivisionAccentForTheme, type ThemeMode } from '../utils/themeMode';

interface HeroScene3DProps {
  activeDivision: ServiceDivisionId | null;
  onSelectDivision: (divisionId: ServiceDivisionId) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  themeMode: ThemeMode;
}

const _dummyObj = new THREE.Object3D();
const _targetScale = new THREE.Vector3();

function StudioEnvironmentAndPacer({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const { gl, scene, invalidate } = useThree();

  useEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.12;

    const pmrem = new THREE.PMREMGenerator(gl);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  // Software-WebGL frame pacer: waits for GPU fence completion + 80ms cooldown
  useEffect(() => {
    if (!isSoftwareGl) return;
    let active = true;
    let timerId = 0;

    const scheduleNext = () => {
      if (!active) return;
      const context = gl.getContext() as WebGL2RenderingContext | null;
      if (context && typeof context.fenceSync === 'function') {
        const sync = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0);
        context.flush();
        const poll = () => {
          if (!active) {
            if (sync) context.deleteSync(sync);
            return;
          }
          const status = sync ? context.getSyncParameter(sync, context.SYNC_STATUS) : context.SIGNALED;
          if (status === context.UNSIGNALED) {
            timerId = window.setTimeout(poll, 8);
          } else {
            if (sync) context.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!active) return;
              invalidate();
              scheduleNext();
            }, 90);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        timerId = window.setTimeout(() => {
          if (!active) return;
          invalidate();
          scheduleNext();
        }, 120);
      }
    };

    // Draw initial crisp frame immediately
    invalidate();
    timerId = window.setTimeout(scheduleNext, 120);

    return () => {
      active = false;
      window.clearTimeout(timerId);
    };
  }, [gl, invalidate, isSoftwareGl]);

  return null;
}

function CentralGeometricCore({
  isSoftwareGl,
  themeMode,
}: {
  isSoftwareGl: boolean;
  themeMode: ThemeMode;
}) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const goldRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const dotsRef = useRef<THREE.InstancedMesh>(null);

  const isMidnight = themeMode === 'midnight';
  const brushedMap = useMemo(() => createBrushedMetalTexture(), []);
  const globeDots = useMemo(() => buildFibonacciSpherePoints(190, 1.38), []);

  // Build beveled rectangular ribbon profile for the signature K&K gold orbital band
  const goldRibbonGeometry = useMemo(() => {
    const geom = new THREE.TorusGeometry(1.78, 0.085, 16, 96);
    geom.scale(1.08, 1, 0.55);
    return geom;
  }, []);

  useEffect(() => {
    const mesh = dotsRef.current;
    if (!mesh) return;
    const colorA = new THREE.Color(isMidnight ? '#00D4FF' : '#0D5BFF');
    const colorB = new THREE.Color(isMidnight ? '#38BDF8' : '#0891B2');
    const colorGold = new THREE.Color(isMidnight ? '#F3D36B' : '#D97706');
    const tempColor = new THREE.Color();

    globeDots.forEach((pt, idx) => {
      _dummyObj.position.copy(pt);
      const scale = idx % 7 === 0 ? 1.4 : 0.9 + (idx % 3) * 0.16;
      _dummyObj.scale.setScalar(scale);
      _dummyObj.updateMatrix();
      mesh.setMatrixAt(idx, _dummyObj.matrix);

      if (idx % 15 === 0) {
        tempColor.copy(colorGold);
      } else {
        tempColor.copy(idx % 2 === 0 ? colorA : colorB);
      }
      mesh.setColorAt(idx, tempColor);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [globeDots, isMidnight]);

  useEffect(() => {
    return () => {
      brushedMap.dispose();
      goldRibbonGeometry.dispose();
    };
  }, [brushedMap, goldRibbonGeometry]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.08);
    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += delta * 0.24;
    }
    if (goldRingRef.current) {
      goldRingRef.current.rotation.z += delta * 0.14;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.09;
    }
    void state;
  });

  return (
    <group>
      {/* Rotating globe assembly */}
      <group ref={coreGroupRef}>
        {/* Part 1: Inner faceted crystal nucleus */}
        <mesh>
          <icosahedronGeometry args={[0.74, 1]} />
          <meshPhysicalMaterial
            color={isMidnight ? '#0B4F78' : '#0D5BFF'}
            emissive={isMidnight ? '#00A8E8' : '#0284C7'}
            emissiveIntensity={isMidnight ? 0.48 : 0.28}
            metalness={isMidnight ? 0.35 : 0.42}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Part 2: Mid translucent holographic sphere */}
        <mesh>
          <sphereGeometry args={[1.18, 28, 20]} />
          <meshPhysicalMaterial
            color={isMidnight ? '#032645' : '#0EA5E9'}
            emissive={isMidnight ? '#0284C7' : '#0D5BFF'}
            emissiveIntensity={isMidnight ? 0.28 : 0.12}
            roughness={0.18}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.12}
            transparent
            opacity={isMidnight ? (isSoftwareGl ? 0.36 : 0.42) : isSoftwareGl ? 0.24 : 0.3}
            depthWrite={false}
          />
        </mesh>

        {/* Part 3: Latitude/longitude digital wireframe shell */}
        <mesh>
          <sphereGeometry args={[1.34, 18, 12]} />
          <meshStandardMaterial
            color={isMidnight ? '#00D4FF' : '#0D5BFF'}
            emissive={isMidnight ? '#00D4FF' : '#0891B2'}
            emissiveIntensity={isMidnight ? 0.42 : 0.14}
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Part 4: Instanced dotted globe matrix (echoes K&K logo globe) */}
        <instancedMesh ref={dotsRef} args={[undefined, undefined, globeDots.length]} frustumCulled={false}>
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={isMidnight ? '#00D4FF' : '#000000'}
            emissiveIntensity={isMidnight ? 0.55 : 0}
            roughness={0.25}
            metalness={0.35}
          />
        </instancedMesh>

        {/* Part 5: Brushed gold polar latitude collars */}
        <mesh position={[0, 1.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.024, 10, 40]} />
          <meshStandardMaterial
            color={isMidnight ? '#E2B857' : '#D99B26'}
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, -1.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.024, 10, 40]} />
          <meshStandardMaterial
            color={isMidnight ? '#E2B857' : '#D99B26'}
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Part 6: Signature diagonal brushed metallic gold orbital band */}
      <mesh ref={goldRingRef} geometry={goldRibbonGeometry} rotation={[1.18, -0.44, 0.35]}>
        <meshPhysicalMaterial
          color={isMidnight ? '#E7C162' : '#E5A93B'}
          metalness={0.92}
          roughness={0.18}
          bumpMap={brushedMap}
          bumpScale={0.015}
          roughnessMap={brushedMap}
          anisotropy={0.8}
          clearcoat={0.5}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Part 7: Outer orbital trajectory track */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 2 - 0.16, 0.18, 0]}>
        <torusGeometry args={[2.24, 0.015, 8, 112]} />
        <meshStandardMaterial
          color={isMidnight ? '#38BDF8' : '#0891B2'}
          emissive={isMidnight ? '#00D4FF' : '#0D5BFF'}
          emissiveIntensity={isMidnight ? 0.35 : 0.12}
          transparent
          opacity={0.46}
          metalness={0.55}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

interface OrbitingDivisionNodeProps {
  division: ServiceDivision;
  isHighlighted: boolean;
  isSoftwareGl: boolean;
  themeMode: ThemeMode;
  onHoverChange: (id: ServiceDivisionId | null) => void;
  onSelect: (id: ServiceDivisionId) => void;
}

function OrbitingDivisionNode({
  division,
  isHighlighted,
  isSoftwareGl,
  themeMode,
  onHoverChange,
  onSelect,
}: OrbitingDivisionNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const collarRef = useRef<THREE.Mesh>(null);
  const { gl } = useThree();

  const isMidnight = themeMode === 'midnight';
  const nodeAccent = getDivisionAccentForTheme(division.id, themeMode);

  const labelTexture = useMemo(
    () =>
      createNodeLabelTexture(
        division.index,
        division.shortLabel,
        nodeAccent,
        gl.capabilities.getMaxAnisotropy(),
        themeMode,
      ),
    [division.index, division.shortLabel, nodeAccent, gl, themeMode],
  );

  useEffect(() => {
    return () => {
      labelTexture.dispose();
    };
  }, [labelTexture]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.08);
    const t = state.clock.getElapsedTime();
    const pos = computeOrbitNodePosition(division.orbitAngleRad, division.orbitElevation, t, 2.24, 0.2);

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, pos.x, 5, delta);
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        pos.y + (isHighlighted ? 0.14 : 0),
        6,
        delta,
      );
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, pos.z, 5, delta);

      const s = isHighlighted ? 1.16 : 1;
      _targetScale.set(s, s, s);
      groupRef.current.scale.lerp(_targetScale, 1 - Math.exp(-8 * delta));
    }

    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * (isHighlighted ? 1.15 : 0.45);
      crystalRef.current.rotation.x += delta * 0.25;
    }

    if (collarRef.current) {
      collarRef.current.rotation.z -= delta * 0.55;
    }
  });

  const isGold = division.id === 'web' || division.id === 'media';

  return (
    <group
      ref={groupRef}
      position={[
        Math.cos(division.orbitAngleRad) * 2.24,
        division.orbitElevation,
        Math.sin(division.orbitAngleRad) * 2.24 * 0.72,
      ]}
    >
      {/* Invisible expanded raycast hit sphere for effortless clicking */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(division.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHoverChange(division.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onHoverChange(null);
        }}
      >
        <sphereGeometry args={[0.58, 12, 12]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* Part 1: Outer tinted glassmorphic dodecahedron housing */}
      <mesh ref={crystalRef}>
        <dodecahedronGeometry args={[0.34, 0]} />
        <meshPhysicalMaterial
          color={
            isMidnight
              ? isGold
                ? '#FFF2D1'
                : '#D8F6FF'
              : isGold
                ? '#FDE68A'
                : '#BAE6FD'
          }
          emissive={nodeAccent}
          emissiveIntensity={isHighlighted ? 0.42 : isMidnight ? 0.18 : 0.14}
          roughness={0.1}
          metalness={0.15}
          transmission={isSoftwareGl ? 0 : isMidnight ? 0.76 : 0.62}
          thickness={1.1}
          ior={1.48}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={isSoftwareGl ? (isMidnight ? 0.44 : 0.58) : 0.88}
          depthWrite={!isSoftwareGl}
        />
      </mesh>

      {/* Part 2: Precision metallic collar ring */}
      <mesh ref={collarRef} rotation={[Math.PI / 2.4, 0.35, 0]}>
        <torusGeometry args={[0.44, 0.024, 10, 40]} />
        <meshStandardMaterial
          color={isMidnight ? (isGold ? '#E2B857' : '#00D4FF') : isGold ? '#D97706' : '#0D5BFF'}
          emissive={nodeAccent}
          emissiveIntensity={isHighlighted ? 0.6 : isMidnight ? 0.28 : 0.18}
          metalness={0.88}
          roughness={0.18}
        />
      </mesh>

      {/* Part 3: Inner jewel-toned geometric emblem */}
      <mesh>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color={nodeAccent}
          emissive={nodeAccent}
          emissiveIntensity={isHighlighted ? 1.05 : isMidnight ? 0.7 : 0.35}
          metalness={0.35}
          roughness={0.18}
        />
      </mesh>

      {/* Part 4: Crisp floating division nameplate */}
      <sprite position={[0, 0.58, 0.15]} scale={[1.22, 0.35, 1]}>
        <spriteMaterial map={labelTexture} transparent depthWrite={false} />
      </sprite>
    </group>
  );
}

interface HubRigProps {
  activeDivision: ServiceDivisionId | null;
  hoveredDivision: ServiceDivisionId | null;
  isSoftwareGl: boolean;
  themeMode: ThemeMode;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  onHoverChange: (id: ServiceDivisionId | null) => void;
  onSelectDivision: (id: ServiceDivisionId) => void;
}

function InteractiveHubRig({
  activeDivision,
  hoveredDivision,
  isSoftwareGl,
  themeMode,
  mouseRef,
  scrollProgressRef,
  onHoverChange,
  onSelectDivision,
}: HubRigProps) {
  const rigRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const responsiveScale = size.width < 430 ? 0.72 : size.width < 560 ? 0.82 : 0.92;

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.08);
    if (!rigRef.current) return;

    const scrollTilt = scrollProgressRef.current * 0.55;
    const targetRotY = mouseRef.current.x * 0.42 + scrollProgressRef.current * 0.85;
    const targetRotX = -mouseRef.current.y * 0.26 + scrollTilt * 0.25;
    const targetY = 0.24 - scrollProgressRef.current * 0.42;

    rigRef.current.rotation.y = THREE.MathUtils.damp(rigRef.current.rotation.y, targetRotY, 4.5, delta);
    rigRef.current.rotation.x = THREE.MathUtils.damp(rigRef.current.rotation.x, targetRotX, 4.5, delta);
    rigRef.current.position.y = THREE.MathUtils.damp(rigRef.current.position.y, targetY, 4.5, delta);
  });

  const shadowTexture = useMemo(() => createContactShadowTexture(), []);

  useEffect(() => {
    return () => {
      shadowTexture.dispose();
    };
  }, [shadowTexture]);

  return (
    <>
      <group ref={rigRef} scale={[responsiveScale, responsiveScale, responsiveScale]} position={[0, 0.24, 0]}>
        <CentralGeometricCore isSoftwareGl={isSoftwareGl} themeMode={themeMode} />
        {SERVICE_DIVISIONS.map((division) => (
          <OrbitingDivisionNode
            key={division.id}
            division={division}
            isHighlighted={hoveredDivision === division.id || activeDivision === division.id}
            isSoftwareGl={isSoftwareGl}
            themeMode={themeMode}
            onHoverChange={onHoverChange}
            onSelect={onSelectDivision}
          />
        ))}
      </group>

      {/* Soft radial contact shadow grounding the floating hub in bright Pearl studio mode */}
      {themeMode === 'pearl' && (
        <mesh position={[0, -1.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.4 * responsiveScale, 3.2 * responsiveScale]} />
          <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} />
        </mesh>
      )}
    </>
  );
}

export default function HeroScene3D({
  activeDivision,
  onSelectDivision,
  scrollProgressRef,
  themeMode,
}: HeroScene3DProps) {
  const [hoveredDivision, setHoveredDivision] = useState<ServiceDivisionId | null>(null);
  const [webglLost, setWebglLost] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isSoftwareGl = useMemo(() => detectSoftwareWebGl(), []);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mouseRef.current.x = Math.max(-1, Math.min(1, nx));
    mouseRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    mouseRef.current.x = 0;
    mouseRef.current.y = 0;
    setHoveredDivision(null);
  };

  const focusedDivision = SERVICE_DIVISIONS.find(
    (d) => d.id === (hoveredDivision ?? activeDivision),
  );

  const isMidnight = themeMode === 'midnight';

  return (
    <div
      data-testid="hero-3d-hub"
      data-hovered-division={hoveredDivision ?? 'none'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ backgroundImage: 'var(--kk-hub-aura)' }}
      className="relative w-full h-[380px] sm:h-[440px] lg:h-[540px] overflow-hidden"
    >
      {/* Subtle non-intrusive interaction cue */}
      <div className="pointer-events-none absolute top-2 right-2 z-10 hidden sm:flex items-center justify-end text-xs text-[var(--kk-ink-muted)]">
        <span>Click any orbiting node to explore</span>
      </div>

      {webglLost ? (
        <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
          <img
            src="/assets/aistudio/k_and_k_logo_6aaa9631.png"
            alt="K and K Consultancy and Services emblem"
            referrerPolicy="no-referrer"
            className="h-32 w-32 rounded-2xl object-contain mb-4 shadow-md"
          />
          <p className="text-sm text-[var(--kk-ink-body)] max-w-xs">
            Select a core division below to jump directly to its services.
          </p>
        </div>
      ) : (
        <div className="w-full h-full">
          <Canvas
            dpr={isSoftwareGl ? 1 : [1, 2]}
            frameloop={isSoftwareGl ? 'demand' : 'always'}
            camera={{ position: [0, 0.25, 7.6], fov: 40, near: 0.1, far: 100 }}
            gl={{
              antialias: !isSoftwareGl,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              canvas.addEventListener('webglcontextlost', (event) => {
                event.preventDefault();
                setWebglLost(true);
              });
              canvas.addEventListener('webglcontextrestored', () => {
                setWebglLost(false);
              });
            }}
          >
            <fog attach="fog" args={[isMidnight ? '#030D1B' : '#F7FAFE', 11, 24]} />
            <StudioEnvironmentAndPacer isSoftwareGl={isSoftwareGl} />

            {/* Adaptive studio 3-point lighting matching active theme */}
            <hemisphereLight
              args={[
                isMidnight ? '#5DD9FF' : '#FFFFFF',
                isMidnight ? '#0A2146' : '#CBD8EA',
                isMidnight ? 0.95 : 1.15,
              ]}
            />
            <directionalLight
              position={[5, 6, 5]}
              intensity={isMidnight ? 2.2 : 2.4}
              color={isMidnight ? '#FFF3D6' : '#FFF7E6'}
            />
            <directionalLight
              position={[-6, -2, -4]}
              intensity={1.3}
              color={isMidnight ? '#06B6D4' : '#0EA5E9'}
            />
            <pointLight
              position={[0, 2.5, 3.5]}
              intensity={isMidnight ? 1.15 : 0.95}
              color={isMidnight ? '#FBBF24' : '#F59E0B'}
              distance={12}
            />

            <InteractiveHubRig
              activeDivision={activeDivision}
              hoveredDivision={hoveredDivision}
              isSoftwareGl={isSoftwareGl}
              themeMode={themeMode}
              mouseRef={mouseRef}
              scrollProgressRef={scrollProgressRef}
              onHoverChange={setHoveredDivision}
              onSelectDivision={onSelectDivision}
            />
          </Canvas>
        </div>
      )}

      {/* Bottom compact interactive division dock (solid/rgba surface — no backdrop-filter over WebGL) */}
      <div className="absolute bottom-2 left-2 right-2 z-10 flex flex-col gap-2">
        {focusedDivision && (
          <div className="mx-auto max-w-md rounded-lg border border-[var(--kk-border)] bg-[var(--kk-dock-bg)] px-3.5 py-2 text-center shadow-[var(--kk-card-shadow)]">
            <p className="text-xs font-semibold text-[var(--kk-ink)]">
              {focusedDivision.title}
              <span className="text-[var(--kk-ink-muted)] font-normal">
                {' '}
                · {focusedDivision.turnaround}
              </span>
            </p>
          </div>
        )}
        <div
          role="group"
          aria-label="Core service divisions"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl border border-[var(--kk-border)] bg-[var(--kk-dock-bg)] p-1.5 shadow-[var(--kk-card-shadow)]"
        >
          {SERVICE_DIVISIONS.map((division) => {
            const isSelected = hoveredDivision === division.id || activeDivision === division.id;
            return (
              <button
                key={division.id}
                type="button"
                onMouseEnter={() => setHoveredDivision(division.id)}
                onMouseLeave={() => setHoveredDivision(null)}
                onFocus={() => setHoveredDivision(division.id)}
                onBlur={() => setHoveredDivision(null)}
                onClick={() => onSelectDivision(division.id)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--kk-cta-bg)] text-[var(--kk-cta-ink)]'
                    : 'bg-[var(--kk-dock-btn)] text-[var(--kk-ink)] hover:bg-[var(--kk-dock-btn-hover)] hover:text-[var(--kk-accent-blue)]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] ${
                    isSelected ? 'opacity-80' : 'text-[var(--kk-accent-blue)]'
                  }`}
                >
                  {division.index}
                </span>
                <span>{division.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

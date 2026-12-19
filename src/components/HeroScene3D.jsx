import React, { useMemo, useRef, useEffect, useState, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import * as THREE from "three";

function isWebGLSupported() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/* ── Curved Page Geometry Builder ─────────────────────────── */
function createCurvedPageGeometry(width = 0.95, height = 1.35, side = 1) {
  const geom = new THREE.PlaneGeometry(width, height, 24, 12);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    // Normalize u from 0 (spine) to 1 (outer edge)
    const u = (x / width + 0.5);
    const localU = side === 1 ? u : 1 - u;
    // Natural book page arch: rises near spine, settles toward outer edge
    const arch = Math.sin(localU * Math.PI) * 0.16 + localU * 0.04;
    pos.setZ(i, arch);
  }
  geom.computeVertexNormals();
  return geom;
}

/* ── Saraswati Yantra Canvas Texture (Exact Red on Ivory) ─── */
function createSaraswatiYantraTexture() {
  const w = 512;
  const h = 728;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Ivory paper background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#A61C24";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const rows = 7;
  const totalWidth = 420;
  const dx = totalWidth / rows; // 60px per triangle base
  const dy = dx * 0.866; // ~52px equilateral height
  const centerX = w / 2;

  const topBaseY = 278;

  // 1. Draw the 7 rows of UPWARD-pointing triangles (7, 6, 5, 4, 3, 2, 1)
  for (let r = 0; r < rows; r++) {
    const count = rows - r;
    const baseY = topBaseY + r * dy;
    const apexY = baseY - dy;
    const rowStartX = centerX - (count * dx) / 2;

    for (let c = 0; c < count; c++) {
      const xL = rowStartX + c * dx;
      const xR = xL + dx;
      const xM = xL + dx / 2;

      ctx.beginPath();
      ctx.moveTo(xL, baseY);
      ctx.lineTo(xM, apexY);
      ctx.lineTo(xR, baseY);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // 2. Draw the 7 upper crests matching the exact close-up geometry:
  //    - Right side continues straight up-right from left edge into a closed hollow eyelet circle.
  //    - Left side continues straight up-left from right edge, then arches tall over to the right.
  const topStartX = centerX - (rows * dx) / 2;
  const topApexY = topBaseY - dy;

  for (let c = 0; c < rows; c++) {
    const ax = topStartX + (c + 0.5) * dx;
    const ay = topApexY;

    // Closed hollow eyelet circle seated on the inner-right of the crest
    const circleX = ax + dx * 0.16;
    const circleY = ay - dy * 0.86;
    const circleR = dx * 0.14;

    // Strand A: left triangle side continues up-right smoothly into right edge of eyelet
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.bezierCurveTo(
      ax + dx * 0.25,
      ay - dy * 0.44,
      circleX + circleR + dx * 0.02,
      ay - dy * 0.66,
      circleX + circleR,
      circleY
    );
    ctx.stroke();

    // Hollow eyelet ring
    ctx.beginPath();
    ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);
    ctx.stroke();

    // Strand B: right triangle side continues up-left smoothly, then arches over to the right
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.bezierCurveTo(
      ax - dx * 0.26,
      ay - dy * 0.46,
      ax - dx * 0.37,
      ay - dy * 0.86,
      ax - dx * 0.34,
      ay - dy * 1.18
    );
    ctx.bezierCurveTo(
      ax - dx * 0.31,
      ay - dy * 1.48,
      ax - dx * 0.12,
      ay - dy * 1.66,
      ax + dx * 0.24,
      ay - dy * 1.66
    );
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/* ── Sculpted Open Poetry Book + Brass Quill ────────────── */
function PoeticSculpture({ mouseRef, reducedMotion }) {
  const groupRef = useRef();
  const flutterLeftRef = useRef();
  const flutterRightRef = useRef();

  const rightPageGeom = useMemo(() => createCurvedPageGeometry(0.95, 1.35, 1), []);
  const leftPageGeom = useMemo(() => createCurvedPageGeometry(0.95, 1.35, -1), []);
  const yantraTexture = useMemo(() => createSaraswatiYantraTexture(), []);

  useEffect(() => {
    return () => {
      rightPageGeom.dispose();
      leftPageGeom.dispose();
      yantraTexture.dispose();
    };
  }, [rightPageGeom, leftPageGeom, yantraTexture]);

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const mx = mouseRef?.current?.x || 0;
    const my = mouseRef?.current?.y || 0;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mx * 0.25 + Math.sin(t * 0.3) * 0.08,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -Math.PI / 4 - my * 0.14,
        0.05
      );
    }

    if (flutterLeftRef.current && flutterRightRef.current && !reducedMotion) {
      flutterLeftRef.current.rotation.y = 0.08 + Math.sin(t * 1.4) * 0.06;
      flutterRightRef.current.rotation.y = -0.08 - Math.sin(t * 1.4 + 0.6) * 0.06;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.15}
      floatIntensity={reducedMotion ? 0 : 0.25}
    >
      <group ref={groupRef} position={[0, 0.05, 0]}>
        {/* Rounded Antique Brass Spine */}
        <mesh position={[0, 0, -0.02]}>
          <cylinderGeometry args={[0.045, 0.045, 1.4, 20]} />
          <meshStandardMaterial color="#B88A44" roughness={0.3} metalness={0.75} />
        </mesh>

        {/* Deep Forest-Green Hardcover Backing */}
        <mesh position={[-0.52, 0, -0.05]} rotation={[0, 0.16, 0]}>
          <boxGeometry args={[1.02, 1.42, 0.025]} />
          <meshStandardMaterial color="#2D4A3E" roughness={0.72} metalness={0.08} />
        </mesh>
        <mesh position={[0.52, 0, -0.05]} rotation={[0, -0.16, 0]}>
          <boxGeometry args={[1.02, 1.42, 0.025]} />
          <meshStandardMaterial color="#2D4A3E" roughness={0.72} metalness={0.08} />
        </mesh>

        {/* Base Curved Ivory Page Stacks */}
        <mesh geometry={leftPageGeom} position={[-0.5, 0, 0.0]} rotation={[0, 0.08, 0]}>
          <meshStandardMaterial color="#FAF8F4" roughness={0.82} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={rightPageGeom} position={[0.5, 0, 0.0]} rotation={[0, -0.08, 0]}>
          <meshStandardMaterial color="#FAF8F4" roughness={0.82} side={THREE.DoubleSide} />
        </mesh>

        {/* Upper Gently Fluttering Pages */}
        <mesh
          ref={flutterLeftRef}
          geometry={leftPageGeom}
          position={[-0.49, 0, 0.025]}
          rotation={[0, 0.08, 0]}
        >
          <meshStandardMaterial
            map={yantraTexture}
            roughness={0.78}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh
          ref={flutterRightRef}
          geometry={rightPageGeom}
          position={[0.49, 0, 0.025]}
          rotation={[0, -0.08, 0]}
        >
          <meshStandardMaterial color="#FFFFFF" roughness={0.78} side={THREE.DoubleSide} />
        </mesh>

        {/* Sculpted Brass Quill Resting Above the Pages */}
        <group position={[0.35, 0.25, 0.35]} rotation={[0.25, -0.35, -0.55]}>
          {/* Quill Shaft */}
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.008, 0.018, 1.15, 12]} />
            <meshStandardMaterial color="#B88A44" roughness={0.28} metalness={0.82} />
          </mesh>
          {/* Quill Nib */}
          <mesh position={[0, -0.38, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.022, 0.14, 12]} />
            <meshStandardMaterial color="#C6A46A" roughness={0.22} metalness={0.9} />
          </mesh>
          {/* Soft Sage Plume */}
          <mesh position={[0.02, 0.42, 0]} scale={[0.14, 0.55, 0.02]}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color="#E4ECE6" roughness={0.65} transparent opacity={0.9} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function HeroScene3D({ mouseRef }) {
  const [webglReady, setWebglReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglReady(isWebGLSupported());
    const updateViewport = () => setIsMobile(window.innerWidth < 768);
    updateViewport();
    window.addEventListener("resize", updateViewport);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", onMotionChange);

    return () => {
      window.removeEventListener("resize", updateViewport);
      mediaQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  const fallback = (
    <div aria-hidden="true" className="w-full h-full flex items-center justify-center">
      <div className="w-56 h-56 rounded-full border border-gold/40 flex items-center justify-center">
        <span className="font-serif italic text-espresso/60 text-lg">कलाकाव्यकुंज</span>
      </div>
    </div>
  );

  if (!webglReady) return fallback;

  return (
    <SceneErrorBoundary fallback={fallback}>
      <div className="w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas
          camera={{ position: [0, 0.15, 4.3], fov: 38 }}
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={1.1} color="#FAF8F4" />
          <directionalLight position={[4, 5, 5]} intensity={1.6} color="#FFFFFF" />
          <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#E4ECE6" />
          <pointLight position={[0.5, 1.6, 2.5]} intensity={1.0} color="#B88A44" />

          <PoeticSculpture mouseRef={mouseRef} reducedMotion={reducedMotion} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.05}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={(Math.PI * 2) / 3}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}

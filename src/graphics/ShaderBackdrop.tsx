import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { GraphicsMode } from '../types/prompt';
import { FULLSCREEN_VERTEX_SHADER, PRISM_FRAGMENT_SHADER } from './shaders';

interface ShaderBackdropProps {
  mode: GraphicsMode;
  reducedMotion: boolean;
}

export function ShaderBackdrop({ mode, reducedMotion }: ShaderBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<GraphicsMode>(mode);
  const reducedRef = useRef<boolean>(reducedMotion);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x07080d, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Scene 1: Fullscreen GLSL shader (Prism Field / Studio Grid)
    const shaderScene = new THREE.Scene();
    const orthoCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          window.innerWidth * renderer.getPixelRatio(),
          window.innerHeight * renderer.getPixelRatio()
        ),
      },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uMode: { value: modeRef.current === 'grid' ? 1.0 : 0.0 },
    };

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERTEX_SHADER,
      fragmentShader: PRISM_FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    const quadMesh = new THREE.Mesh(quadGeo, quadMat);
    shaderScene.add(quadMesh);

    // Scene 2: 3D Neural Lattice (interactive wireframe torus knot + starfield)
    const latticeScene = new THREE.Scene();
    const perspCamera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    perspCamera.position.z = 8.2;

    const knotGeo = new THREE.TorusKnotGeometry(2.15, 0.42, 180, 24, 2, 3);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    latticeScene.add(knotMesh);

    const shellGeo = new THREE.IcosahedronGeometry(3.45, 2);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    latticeScene.add(shellMesh);

    const particleCount = 900;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cAmber = new THREE.Color(0xf59e0b);
    const cCyan = new THREE.Color(0x22d3ee);
    const cWarm = new THREE.Color(0xf4f2ec);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.8 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const pick = Math.random();
      const col = pick < 0.35 ? cAmber : pick < 0.72 ? cCyan : cWarm;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    latticeScene.add(particles);

    // Smooth input state
    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    let targetScroll = 0;
    let currentScroll = 0;
    let elapsed = 0;
    let lastTimestamp = performance.now();
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = window.scrollY / maxScroll;
    };

    const onResize = () => {
      const width = window.innerWidth;
      const height = Math.max(window.innerHeight, 1);
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height);
      uniforms.uResolution.value.set(width * dpr, height * dpr);
      perspCamera.aspect = width / height;
      perspCamera.updateProjectionMatrix();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (document.hidden) {
        lastTimestamp = now;
        return;
      }

      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      const speed = reducedRef.current ? 0.06 : 1.0;
      elapsed += dt * speed;

      currentMouse.lerp(targetMouse, 0.06);
      currentScroll += (targetScroll - currentScroll) * 0.08;

      const targetModeVal = modeRef.current === 'grid' ? 1.0 : 0.0;
      uniforms.uMode.value += (targetModeVal - uniforms.uMode.value) * 0.08;
      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value.copy(currentMouse);
      uniforms.uScroll.value = currentScroll;

      renderer.autoClear = true;
      renderer.render(shaderScene, orthoCamera);

      if (modeRef.current === 'lattice') {
        const mx = (currentMouse.x - 0.5) * 1.4;
        const my = (currentMouse.y - 0.5) * 1.1;

        knotMesh.rotation.x = elapsed * 0.24 + my * 0.55;
        knotMesh.rotation.y = elapsed * 0.31 + mx * 0.75;
        knotMesh.position.y = -currentScroll * 1.2;

        shellMesh.rotation.x = -elapsed * 0.14 - my * 0.35;
        shellMesh.rotation.y = -elapsed * 0.19 - mx * 0.45;
        shellMesh.position.y = -currentScroll * 0.8;

        particles.rotation.y = elapsed * 0.055 + mx * 0.3;
        particles.rotation.x = elapsed * 0.025 + my * 0.2;

        renderer.autoClear = false;
        renderer.clearDepth();
        renderer.render(latticeScene, perspCamera);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      quadGeo.dispose();
      quadMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.16), transparent 45%), radial-gradient(circle at 80% 30%, rgba(34,211,238,0.14), transparent 50%), #07080D',
        }}
      />
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-10 opacity-45"
      />
    </>
  );
}

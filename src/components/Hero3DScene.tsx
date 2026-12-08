import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {MAIN_SERVICES, MainServicePillar} from '../data/paknetfix';

interface Hero3DSceneProps {
  onInspectService: (service: MainServicePillar) => void;
}

// Reusable scratch math objects outside animation loop (zero per-frame GC)
const _targetScale = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function Hero3DScene({onInspectService}: Hero3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeStageRef = useRef<number>(0);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const activeService = MAIN_SERVICES[activeStage] ?? MAIN_SERVICES[0];

  const handleSelectStage = (idx: number) => {
    setActiveStage(idx);
    activeStageRef.current = idx;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07150f);
    scene.fog = new THREE.FogExp2(0x07150f, 0.048);

    // Procedural Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 6.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(0, 0.15, 0);
    controls.update();

    // Three-point Studio Lighting (Warm Key + Cool/Emerald Hemisphere + Amber Rim)
    const hemiLight = new THREE.HemisphereLight(0xdcfce7, 0x051a12, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.1);
    keyLight.position.set(5, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.45);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    // Root Architectural Assembly
    const systemGroup = new THREE.Group();
    scene.add(systemGroup);

    // 1. Architectural Octagonal Base Plinth (Grounded reference)
    const plinthBaseGeo = new THREE.CylinderGeometry(2.15, 2.35, 0.14, 8);
    const darkObsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0b1612,
      roughness: 0.35,
      metalness: 0.72,
    });
    const plinthBase = new THREE.Mesh(plinthBaseGeo, darkObsidianMat);
    plinthBase.position.y = -1.35;
    systemGroup.add(plinthBase);

    const plinthTrimGeo = new THREE.TorusGeometry(2.16, 0.025, 12, 8);
    const brushedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.22,
      metalness: 0.92,
    });
    const plinthTrim = new THREE.Mesh(plinthTrimGeo, brushedGoldMat);
    plinthTrim.rotation.x = Math.PI / 2;
    plinthTrim.rotation.z = Math.PI / 8;
    plinthTrim.position.y = -1.27;
    systemGroup.add(plinthTrim);

    // Subtle architectural floor grid ring
    const gridHelper = new THREE.PolarGridHelper(3.4, 8, 4, 48, 0x1e3a2f, 0x112920);
    gridHelper.position.y = -1.42;
    systemGroup.add(gridHelper);

    // 2. Central Faceted Emerald Core + Precision Brass Frame
    const coreGroup = new THREE.Group();
    coreGroup.position.y = 0.2;
    systemGroup.add(coreGroup);

    const coreCrystalGeo = new THREE.OctahedronGeometry(0.68, 0);
    const emeraldCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f5132,
      emissive: 0x064e3b,
      emissiveIntensity: 0.45,
      roughness: 0.14,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const coreCrystal = new THREE.Mesh(coreCrystalGeo, emeraldCoreMat);
    coreGroup.add(coreCrystal);

    const coreCageGeo = new THREE.IcosahedronGeometry(0.95, 0);
    const coreCageMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.25,
      metalness: 0.88,
      wireframe: true,
    });
    const coreCage = new THREE.Mesh(coreCageGeo, coreCageMat);
    coreGroup.add(coreCage);

    // Central axis spindle connecting plinth to core
    const spindleGeo = new THREE.CylinderGeometry(0.035, 0.08, 1.45, 16);
    const spindle = new THREE.Mesh(spindleGeo, brushedGoldMat);
    spindle.position.y = -0.62;
    systemGroup.add(spindle);

    // 3. Three Tilted Orbital System Rings (01 Web Dev, 02 SEO, 03 AI Automation)
    const ringConfigs = [
      {radius: 1.65, tiltX: 0.48, tiltZ: 0.28, speed: 0.45},
      {radius: 1.98, tiltX: -0.52, tiltZ: 0.56, speed: -0.36},
      {radius: 2.32, tiltX: 0.22, tiltZ: -0.64, speed: 0.28},
    ];

    const ringPivots: THREE.Group[] = [];
    const ringMaterials: THREE.MeshStandardMaterial[] = [];
    const satelliteMeshes: THREE.Mesh[] = [];

    const ringTubeGeos: THREE.TorusGeometry[] = [];
    const satGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const satHaloGeo = new THREE.TorusGeometry(0.18, 0.015, 10, 24);

    ringConfigs.forEach((cfg, idx) => {
      const pivot = new THREE.Group();
      pivot.position.y = 0.2;
      pivot.rotation.set(cfg.tiltX, idx * 0.7, cfg.tiltZ);
      systemGroup.add(pivot);

      const torusGeo = new THREE.TorusGeometry(cfg.radius, 0.026, 16, 72);
      ringTubeGeos.push(torusGeo);

      const mat = new THREE.MeshStandardMaterial({
        color: idx === 0 ? 0xf59e0b : 0x34d399,
        emissive: idx === 0 ? 0xd97706 : 0x064e3b,
        emissiveIntensity: idx === 0 ? 0.55 : 0.2,
        roughness: 0.24,
        metalness: 0.85,
      });
      ringMaterials.push(mat);

      const ringMesh = new THREE.Mesh(torusGeo, mat);
      ringMesh.rotation.x = Math.PI / 2;
      pivot.add(ringMesh);

      // Satellite Data Node orbiting on the ring
      const satMesh = new THREE.Mesh(satGeo, brushedGoldMat);
      satMesh.position.set(cfg.radius, 0, 0);
      const satHalo = new THREE.Mesh(satHaloGeo, mat);
      satMesh.add(satHalo);
      pivot.add(satMesh);
      satelliteMeshes.push(satMesh);

      ringPivots.push(pivot);
    });

    // 4. Instanced Ambient Architectural Nodes (32 subtle floating cubes)
    const particleCount = 32;
    const particleGeo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      roughness: 0.3,
      metalness: 0.7,
    });
    const instancedParticles = new THREE.InstancedMesh(
      particleGeo,
      particleMat,
      particleCount
    );
    instancedParticles.frustumCulled = false;

    const dummy = new THREE.Object3D();
    const particleOffsets = Array.from({length: particleCount}, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2,
      radius: 2.55 + (i % 4) * 0.32,
      yBase: -0.9 + ((i * 0.37) % 2.4),
      speed: 0.12 + (i % 3) * 0.04,
    }));

    particleOffsets.forEach((p, i) => {
      dummy.position.set(
        Math.cos(p.angle) * p.radius,
        p.yBase,
        Math.sin(p.angle) * p.radius
      );
      dummy.updateMatrix();
      instancedParticles.setMatrixAt(i, dummy.matrix);
    });
    instancedParticles.instanceMatrix.needsUpdate = true;
    systemGroup.add(instancedParticles);

    // Pre-compile shaders on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // WebGL Context Loss Handling
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Resize Observer for crisp container fit
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop with Software-WebGL afterDraw Pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const selectedIdx = activeStageRef.current;

      if (!prefersReducedMotion) {
        coreCrystal.rotation.y += delta * 0.55;
        coreCrystal.rotation.x = Math.sin(elapsed * 0.8) * 0.15;
        coreCage.rotation.y -= delta * 0.32;
        coreCage.rotation.z += delta * 0.18;
        coreGroup.position.y = 0.2 + Math.sin(elapsed * 1.4) * 0.06;

        ringPivots.forEach((pivot, idx) => {
          const cfg = ringConfigs[idx];
          pivot.rotation.y += delta * cfg.speed;

          const isFocused = idx === selectedIdx;
          const targetS = isFocused ? 1.07 : 0.96;
          _targetScale.set(targetS, targetS, targetS);
          pivot.scale.lerp(_targetScale, 1 - Math.exp(-6 * delta));

          const mat = ringMaterials[idx];
          const targetEmissive = isFocused ? 0.75 : 0.18;
          mat.emissiveIntensity = THREE.MathUtils.damp(
            mat.emissiveIntensity,
            targetEmissive,
            6,
            delta
          );
          mat.color.setHex(isFocused ? 0xf59e0b : 0x34d399);
          mat.emissive.setHex(isFocused ? 0xd97706 : 0x064e3b);
        });

        // Subtle orbit of instanced nodes
        for (let i = 0; i < particleCount; i++) {
          const p = particleOffsets[i];
          const a = p.angle + elapsed * p.speed;
          dummy.position.set(
            Math.cos(a) * p.radius,
            p.yBase + Math.sin(elapsed * 1.2 + i) * 0.08,
            Math.sin(a) * p.radius
          );
          dummy.rotation.set(elapsed * 0.4, a, 0);
          dummy.updateMatrix();
          instancedParticles.setMatrixAt(i, dummy.matrix);
        }
        instancedParticles.instanceMatrix.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      plinthBaseGeo.dispose();
      plinthTrimGeo.dispose();
      coreCrystalGeo.dispose();
      coreCageGeo.dispose();
      spindleGeo.dispose();
      satGeo.dispose();
      satHaloGeo.dispose();
      particleGeo.dispose();
      ringTubeGeos.forEach((g) => g.dispose());

      darkObsidianMat.dispose();
      brushedGoldMat.dispose();
      emeraldCoreMat.dispose();
      coreCageMat.dispose();
      particleMat.dispose();
      ringMaterials.forEach((m) => m.dispose());

      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex h-[430px] sm:h-[480px] lg:h-full lg:min-h-[490px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#1E3A2F] bg-[#07150F]">
      {/* Dedicated WebGL Mount Container */}
      <div
        ref={mountRef}
        className="absolute inset-0 z-0 h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D PaKNetFiX Growth Architecture Model — drag to rotate"
      />

      {/* Fallback Backdrop if WebGL fails */}
      {webglUnavailable && (
        <div className="absolute inset-0 z-0 flex items-center justify-center bg-gradient-to-br from-[#064E3B] to-[#07150F] p-8 text-center">
          <div>
            <p className="font-mono text-xs font-bold text-[#F59E0B] uppercase">
              PaKNetFiX Systems Engine
            </p>
            <p className="mt-2 text-lg font-bold text-white">
              Web Development · SEO · AI Automation
            </p>
          </div>
        </div>
      )}

      {/* Minimal Top Spec Readout (unobtrusive, no side clutter) */}
      <div className="relative z-10 pointer-events-none flex items-center justify-between px-5 pt-4">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#F59E0B] uppercase">
          Interactive 3D System · Drag to Orbit
        </span>
        <span className="font-mono text-[11px] text-[#D4D4D8]">
          {activeService.index} / {activeService.shortTitle}
        </span>
      </div>

      {/* Bottom Consolidated Control Dock (Zero Viewport Occlusion) */}
      <div className="relative z-10 m-3 sm:m-4 rounded-xl border border-white/15 bg-[#0A1812]/90 p-3 sm:p-3.5 text-white">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* 3-Pillar 3D Focus Selector */}
          <div
            role="tablist"
            aria-label="Inspect 3D system layer"
            className="flex flex-wrap items-center gap-1.5"
          >
            {MAIN_SERVICES.map((svc, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectStage(idx)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#064E3B] text-white border border-[#F59E0B]/70'
                      : 'bg-white/5 text-[#D4D4D8] border border-transparent hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[#F59E0B] mr-1.5">
                    {svc.index}
                  </span>
                  {svc.shortTitle}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onInspectService(activeService)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D97706] px-3.5 py-1.5 text-xs font-bold text-[#0A0A0A] transition-colors hover:bg-[#F59E0B] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open {activeService.shortTitle} Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

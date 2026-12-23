// Radar 3D da tela inicial — o elemento de imersão do jogo (padrão
// WareTrack: 3D com significado, não enfeite). O radar é o "olho" do
// jogador: varre o campo, encontra os sinais e acende os pontos
// (os golpes) em âmbar sobre o disco terracota.
//
// Decisões de engenharia (mesmo padrão do escudo 3D do checa-golpe):
// - three.js puro (sem react-three-fiber/drei): um único objeto não
//   justifica o peso extra do fiber + drei no bundle do PWA.
// - Tudo local e offline: nenhuma textura externa, nenhuma rede.
// - Sem WebGL (aparelho antigo, jsdom, modo restrito) o componente não
//   renderiza nada e o pai usa o radar 2D (SVG) — nunca quebra o app.
// - prefers-reduced-motion: quadro estático, sem varredura nem pulso.
// - O canvas é aria-hidden: o significado vem do texto ao lado.
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../lib/motion';
import {
  MonitorQualidadeAdaptativa,
  classificaGpuTier,
  perfilQualidadeAdaptativa,
  pixelRatioDoTier,
  sondaSinaisGpu,
} from '../lib/gpu-quality';

const TERRA_DARK = 0x431407;
const AMBER = 0xfbbf24;

function ring(radius: number, color: number, opacity: number): THREE.LineLoop {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  return new THREE.LineLoop(geometry, material);
}

function sweepWedge(): THREE.Mesh {
  // Setor de 60° que gira como a varredura do radar.
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.absarc(0, 0, 2.6, 0, Math.PI / 3, false);
  shape.lineTo(0, 0);
  const geometry = new THREE.ShapeGeometry(shape);
  const material = new THREE.MeshBasicMaterial({
    color: AMBER,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  return new THREE.Mesh(geometry, material);
}

export function Radar3D({ size = 320 }: { size?: number }) {
  const hostRef = useRef<HTMLDivElement>(null);
  // Tier de GPU medido (A169): sem WebGL o tier manda para o radar 2D.
  const [tierInicial] = useState(() => classificaGpuTier(sondaSinaisGpu()));
  const [webglOk, setWebglOk] = useState(tierInicial !== 'sem-webgl');

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduced = prefersReducedMotion();

    if (!webglOk) return;
    const perfil = perfilQualidadeAdaptativa(tierInicial);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: perfil.antialias, alpha: true });
    } catch {
      // Sem WebGL: o pai mostra o radar 2D. O setState é adiado para fora
      // do corpo do efeito (a regra react-hooks/set-state-in-effect proíbe
      // a chamada síncrona dentro do efeito).
      queueMicrotask(() => setWebglOk(false));
      return;
    }
    renderer.setPixelRatio(pixelRatioDoTier(perfil, window.devicePixelRatio));
    renderer.shadowMap.enabled = perfil.sombras;
    const aoPerderContexto = () => setWebglOk(false);
    renderer.domElement.addEventListener('webglcontextlost', aoPerderContexto);
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.6, 7.2);
    camera.lookAt(0, 0, 0);

    // Disco do radar (base terracota) + anéis concêntricos.
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(2.75, perfil.segmentos + 16),
      new THREE.MeshStandardMaterial({ color: TERRA_DARK, roughness: 0.9, metalness: 0.05 }),
    );
    scene.add(disc);
    scene.add(ring(0.9, AMBER, 0.5));
    scene.add(ring(1.7, AMBER, 0.35));
    scene.add(ring(2.55, AMBER, 0.6));
    // Cruz do radar.
    const crossMat = new THREE.LineBasicMaterial({ color: AMBER, transparent: true, opacity: 0.3 });
    const hLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.75, 0, 0.01), new THREE.Vector3(2.75, 0, 0.01)]),
      crossMat,
    );
    const vLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -2.75, 0.01), new THREE.Vector3(0, 2.75, 0.01)]),
      crossMat,
    );
    scene.add(hLine, vLine);

    // Varredura (gira no plano do disco).
    const sweep = sweepWedge();
    sweep.position.z = 0.02;
    scene.add(sweep);

    // Pontos (os "golpes" detectados) — posições fixas, determinísticas.
    const blipPositions: Array<[number, number]> = [
      [1.4, 0.9],
      [-1.1, 1.5],
      [0.4, -1.9],
      [-1.9, -0.7],
      [2.1, -1.3],
    ];
    const blips = blipPositions.map(([x, y]) => {
      const blip = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, Math.max(8, perfil.segmentos / 2), Math.max(8, perfil.segmentos / 2)),
        new THREE.MeshBasicMaterial({ color: AMBER }),
      );
      blip.position.set(x, y, 0.05);
      scene.add(blip);
      return blip;
    });

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(2, 3, 5);
    scene.add(key);

    // Inclinação leve do disco para dar profundidade (o "3D" do radar).
    scene.rotation.x = -0.32;
    scene.rotation.y = 0.12;

    let raf = 0;
    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.35;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * -0.35;
    };
    if (!reduced) host.addEventListener('pointermove', onPointer);

    const start = performance.now();
    // Benchmark de frame time (A169): ajusta pixelRatio e sombra.
    const monitor = new MonitorQualidadeAdaptativa(tierInicial, (tier) => {
      const novoPerfil = perfilQualidadeAdaptativa(tier);
      renderer.setPixelRatio(pixelRatioDoTier(novoPerfil, window.devicePixelRatio));
      renderer.shadowMap.enabled = novoPerfil.sombras;
    });
    let ultimoFrame = start;
    const tick = (now: number) => {
      monitor.registrarFrame(now - ultimoFrame);
      ultimoFrame = now;
      const t = (now - start) / 1000;
      if (!reduced && perfil.rotacaoAutomatica) {
        sweep.rotation.z = t * 0.9;
        blips.forEach((blip, i) => {
          const s = 1 + 0.35 * Math.sin(t * 2.4 + i * 1.7);
          blip.scale.setScalar(s);
        });
        scene.rotation.y = 0.12 + pointerX;
        scene.rotation.x = -0.32 + pointerY;
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      renderer.domElement.removeEventListener('webglcontextlost', aoPerderContexto);
      if (!reduced) host.removeEventListener('pointermove', onPointer);
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, [size, tierInicial, webglOk]);

  if (!webglOk) {
    // Radar 2D (SVG) — o veredito nunca depende do 3D.
    return (
      <div role="img" aria-label="Radar de detecção de golpes" className="relative mx-auto" data-fallback-sem-webgl="true" data-gpu-tier={tierInicial} style={{ width: size, height: size }}>
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle cx="100" cy="100" r="96" fill="#431407" />
          <circle cx="100" cy="100" r="72" fill="none" stroke="#fbbf24" strokeOpacity="0.4" />
          <circle cx="100" cy="100" r="46" fill="none" stroke="#fbbf24" strokeOpacity="0.5" />
          <circle cx="100" cy="100" r="20" fill="none" stroke="#fbbf24" strokeOpacity="0.6" />
          <line x1="100" y1="4" x2="100" y2="196" stroke="#fbbf24" strokeOpacity="0.3" />
          <line x1="4" y1="100" x2="196" y2="100" stroke="#fbbf24" strokeOpacity="0.3" />
          <g className="anim-sweep">
            <path d="M100 100 L100 8 A92 92 0 0 1 180 54 Z" fill="#fbbf24" fillOpacity="0.28" />
          </g>
          <circle cx="140" cy="70" r="4" fill="#fbbf24" />
          <circle cx="60" cy="130" r="4" fill="#fbbf24" />
          <circle cx="120" cy="150" r="4" fill="#fbbf24" />
        </svg>
      </div>
    );
  }

  return <div ref={hostRef} aria-hidden="true" data-gpu-tier={tierInicial} style={{ width: size, height: size }} className="mx-auto" />;
}

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AVATARS } from '../data/careerKnowledge';
import type { AvatarId, FacialExpression } from '../types/career';
import { animateHumanAvatar, createHumanAvatar } from './proceduralModels';
import { createContactShadowTexture } from './proceduralTextures';

interface MentorFaceViewportProps {
  avatarId: AvatarId;
  lipSyncRef: React.MutableRefObject<number>;
  expressionRef: React.MutableRefObject<FacialExpression>;
  size?: 'lg' | 'sm';
}

function isSoftwareGlEnv(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function MentorFaceViewport({
  avatarId,
  lipSyncRef,
  expressionRef,
  size = 'lg',
}: MentorFaceViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const av = AVATARS[avatarId];
    const softwareGl = isSoftwareGlEnv();
    const renderer = new THREE.WebGLRenderer({ antialias: !softwareGl, alpha: true });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(softwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0B1326');
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      20
    );
    camera.position.set(0, 1.62, 1.05);
    camera.lookAt(0, 1.59, 0);

    const hemi = new THREE.HemisphereLight('#E0F2FE', '#0F172A', 0.9);
    const key = new THREE.DirectionalLight('#FFF7ED', 1.6);
    key.position.set(1.5, 2.2, 2.5);
    const rim = new THREE.PointLight(av.accentColor, 4.5, 6);
    rim.position.set(-1.1, 1.9, -0.9);
    scene.add(hemi, key, rim);

    const shadowTex = createContactShadowTexture();
    const rig = createHumanAvatar({
      gender: av.gender,
      outfitColor: av.outfitColor,
      accentColor: av.accentColor,
      skinTone: av.skinTone,
      hairColor: av.hairColor,
      hairStyle: av.hairStyle,
      hasGlasses: av.hasGlasses,
      contactShadowTexture: shadowTex,
    });
    scene.add(rig.root);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;
      const amp = lipSyncRef.current;
      const expr = expressionRef.current;

      animateHumanAvatar(rig, dt, elapsed, amp > 0.05 ? 'talk' : 'idle', amp, expr);
      rig.root.rotation.y = Math.sin(elapsed * 0.85) * 0.1;
      camera.position.x = Math.sin(elapsed * 0.6) * 0.025;
      camera.position.y = 1.62 + Math.sin(elapsed * 1.1) * 0.015;
      camera.lookAt(0, 1.59, 0);
      renderer.render(scene, camera);

      if (softwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [avatarId, expressionRef, lipSyncRef]);

  return (
    <div
      ref={mountRef}
      className={
        size === 'sm'
          ? 'w-24 h-24 rounded-xl overflow-hidden border border-white/15 bg-[#0B1326] shrink-0'
          : 'w-32 h-36 sm:w-40 sm:h-44 rounded-xl overflow-hidden border border-white/15 bg-[#0B1326] shrink-0'
      }
      aria-label={`Live 3D face portrait of ${AVATARS[avatarId].name}`}
    />
  );
}

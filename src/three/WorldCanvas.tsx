import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { soundEngine } from '../audio/soundEngine';
import { AVATARS, DISTRICTS } from '../data/careerKnowledge';
import type {
  AABBCollider,
  AvatarId,
  CareerId,
  FacialExpression,
  InteractiveChair,
  ProximityPrompt,
  UserProfile,
} from '../types/career';
import {
  animateHumanAvatar,
  buildCareerVerseWorld,
  createHumanAvatar,
  type HumanAvatarRig,
} from './proceduralModels';
import { createCampusFloorTexture, createContactShadowTexture } from './proceduralTextures';

export interface WorldControllerHandle {
  teleportToDistrict: (districtId: CareerId | 'plaza') => void;
  sitAtDistrictChair: (districtId: CareerId) => void;
  toggleSitNearby: () => void;
  setMobileJoystick: (x: number, y: number) => void;
  setMobileSprint: (sprinting: boolean) => void;
  triggerJump: () => void;
  triggerInteract: () => void;
}

interface WorldCanvasProps {
  profile: UserProfile;
  onlyCareer?: CareerId | null;
  activeDialogueAvatar: AvatarId | null;
  activeDialogueColleagueId: string | null;
  taskPanelOpen?: boolean;
  dialogueLipSyncRef: React.MutableRefObject<number>;
  dialogueExpressionRef: React.MutableRefObject<FacialExpression>;
  activeShiftCareer: CareerId | null;
  paused: boolean;
  onProximityChange: (prompt: ProximityPrompt | null) => void;
  onZoneChange: (zone: CareerId | 'plaza') => void;
  onTelemetryUpdate: (pos: { x: number; z: number; yaw: number; seated: boolean; seatedDistrict: CareerId | null }) => void;
  onInteractAvatar: (avatarId: AvatarId) => void;
  onInteractColleague: (colleagueId: string) => void;
  onOpenDeskTask?: (careerId: CareerId) => void;
  onOpenPortal: (districtId: CareerId) => void;
  controllerRef: React.MutableRefObject<WorldControllerHandle | null>;
}

const _camTargetPos = new THREE.Vector3();
const _camLookTarget = new THREE.Vector3();
const _scratchObj = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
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

export default function WorldCanvas({
  profile,
  onlyCareer = null,
  activeDialogueAvatar,
  activeDialogueColleagueId,
  taskPanelOpen = false,
  dialogueLipSyncRef,
  dialogueExpressionRef,
  activeShiftCareer,
  paused,
  onProximityChange,
  onZoneChange,
  onTelemetryUpdate,
  onInteractAvatar,
  onInteractColleague,
  onOpenDeskTask,
  onOpenPortal,
  controllerRef,
}: WorldCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Store reactive props in refs so WebGL mount runs only when onlyCareer changes
  const propsRef = useRef({
    profile,
    onlyCareer,
    activeDialogueAvatar,
    activeDialogueColleagueId,
    taskPanelOpen,
    activeShiftCareer,
    paused,
    onProximityChange,
    onZoneChange,
    onTelemetryUpdate,
    onInteractAvatar,
    onInteractColleague,
    onOpenDeskTask,
    onOpenPortal,
  });
  propsRef.current = {
    profile,
    onlyCareer,
    activeDialogueAvatar,
    activeDialogueColleagueId,
    taskPanelOpen,
    activeShiftCareer,
    paused,
    onProximityChange,
    onZoneChange,
    onTelemetryUpdate,
    onInteractAvatar,
    onInteractColleague,
    onOpenDeskTask,
    onOpenPortal,
  };

  const playerRigRef = useRef<HumanAvatarRig | null>(null);

  // Live update player avatar visor/jacket color when profile changes
  useEffect(() => {
    const rig = playerRigRef.current;
    if (!rig) return;
    if (rig.visorMesh) {
      const mat = rig.visorMesh.material as THREE.MeshPhysicalMaterial;
      mat.color.set(profile.visorColor);
      mat.emissive.set(profile.visorColor);
    }
  }, [profile.visorColor]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#E6EEF8');
    scene.fog = new THREE.FogExp2('#E6EEF8', 0.0042);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      54,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      260
    );

    // Bright Warm Isometric Studio Lighting
    const hemi = new THREE.HemisphereLight('#FFFFFF', '#CBD5E1', 1.42);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFF7ED', 1.9);
    keyLight.position.set(24, 42, 28);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -62;
    keyLight.shadow.camera.right = 62;
    keyLight.shadow.camera.top = 62;
    keyLight.shadow.camera.bottom = -62;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 140;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const dialogueFaceLight = new THREE.PointLight('#FFF7EB', 0, 8, 1.3);
    scene.add(dialogueFaceLight);

    const anisotropy = renderer.capabilities.getMaxAnisotropy();
    const shadowTex = createContactShadowTexture();

    // Bright studio ground plane
    const floorTex = createCampusFloorTexture(anisotropy);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(280, 280),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.85, metalness: 0.04 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const colliders: AABBCollider[] = [];
    const chairs: InteractiveChair[] = [];
    const activeOnlyCareer = onlyCareer;
    const worldHandles = buildCareerVerseWorld(
      scene,
      anisotropy,
      activeOnlyCareer ?? propsRef.current.profile.targetCareer,
      colliders,
      chairs,
      shadowTex,
      activeOnlyCareer
    );

    // Determine initial spawn: directly inside the user's chosen career field (or Plaza if no onlyCareer)
    const initTarget = activeOnlyCareer ?? propsRef.current.profile.targetCareer;
    const initDistrict = initTarget !== 'unsure' ? DISTRICTS[initTarget] : null;
    const initX = initDistrict ? initDistrict.spawnPoint[0] : 0;
    const initZ = initDistrict ? initDistrict.spawnPoint[2] : 5.5;
    const initFaceYaw = initDistrict
      ? Math.atan2(initDistrict.center[0] - initX, initDistrict.center[2] - initZ)
      : Math.PI;
    const initCamYaw = initFaceYaw + Math.PI + 0.68;

    // Compute floor height including raised 0.24m diorama decks and +Z entrance ramps
    const groundYAt = (wx: number, wz: number): number => {
      const checkIds: CareerId[] = activeOnlyCareer
        ? [activeOnlyCareer]
        : (Object.keys(DISTRICTS) as CareerId[]);
      for (const id of checkIds) {
        const d = DISTRICTS[id];
        const dx = wx - d.center[0];
        const dz = wz - d.center[2];
        if (dx * dx + dz * dz > 144) continue;
        const rotY = -d.angleRad - Math.PI / 2;
        const cos = Math.cos(rotY);
        const sin = Math.sin(rotY);
        const lx = dx * cos + dz * sin;
        const lz = -dx * sin + dz * cos;
        if (Math.abs(lx) < 8.45 && Math.abs(lz) < 7.45) {
          return 0.24;
        }
        if (Math.abs(lx) < 2.35 && lz >= 7.45 && lz <= 8.6) {
          const t = 1 - (lz - 7.45) / 1.15;
          return THREE.MathUtils.clamp(t, 0, 1) * 0.24;
        }
      }
      return 0;
    };

    const initY = groundYAt(initX, initZ);

    // Build Player Avatar
    const playerRig = createHumanAvatar({
      gender: propsRef.current.profile.gender,
      outfitColor: propsRef.current.profile.jacketColor,
      accentColor: propsRef.current.profile.visorColor,
      skinTone: '#D69E7A',
      hairColor: '#161B26',
      hairStyle: propsRef.current.profile.gender === 'female' ? 'bob' : 'parted',
      visorColor: propsRef.current.profile.visorColor,
      contactShadowTexture: shadowTex,
    });
    playerRig.root.position.set(initX, initY, initZ);
    playerRig.root.rotation.y = initFaceYaw;
    scene.add(playerRig.root);
    playerRigRef.current = playerRig;

    // Build Main Guide NPC(s) (strictly only for activeOnlyCareer when chosen) + Floating Story Crystal
    const npcRigs: Partial<Record<AvatarId, HumanAvatarRig>> = {};
    const guideBeacons: THREE.Mesh[] = [];
    const guideHalos: THREE.Mesh[] = [];
    const activeAvatarIds: AvatarId[] = (Object.keys(AVATARS) as AvatarId[]).filter(
      (id) => !activeOnlyCareer || AVATARS[id].districtId === activeOnlyCareer
    );

    activeAvatarIds.forEach((id) => {
      const av = AVATARS[id];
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
      const npcY = Math.max(av.position[1], groundYAt(av.position[0], av.position[2]));
      rig.root.position.set(av.position[0], npcY, av.position[2]);
      rig.root.rotation.y = av.rotationY;

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.78, 0.95, 32),
        new THREE.MeshBasicMaterial({
          color: av.accentColor,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.35,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.04;
      rig.root.add(ring);
      rig.ringMesh = ring;

      // Floating glowing guide beacon + orbiting halo above Main Guide
      const guideCrystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.17, 0),
        new THREE.MeshStandardMaterial({
          color: '#14B8A6',
          emissive: '#0D9488',
          emissiveIntensity: 0.85,
          roughness: 0.18,
        })
      );
      guideCrystal.position.y = 2.15;
      guideCrystal.userData.baseY = 2.15;
      const guideHalo = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.017, 8, 28),
        new THREE.MeshBasicMaterial({ color: '#2DD4BF', transparent: true, opacity: 0.78 })
      );
      guideHalo.position.y = 2.15;
      guideHalo.rotation.x = Math.PI / 2.5;
      guideHalo.userData.baseY = 2.15;
      rig.root.add(guideCrystal, guideHalo);
      guideBeacons.push(guideCrystal);
      guideHalos.push(guideHalo);

      rig.root.userData.interactType = 'avatar';
      rig.root.userData.interactId = id;

      scene.add(rig.root);
      npcRigs[id] = rig;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Player physics & camera state
    const playerPos = new THREE.Vector3(initX, initY, initZ);
    let playerYaw = initFaceYaw;
    let playerVelY = 0;
    let isGrounded = true;
    let seatedChair: InteractiveChair | null = null;
    let camYaw = initCamYaw;
    let camPitch = 0.56;
    let camDistance = 9.4;

    // Start slightly elevated/pulled back so the room smoothly glides into focus on entry
    const entryDist = camDistance + 3.4;
    camera.position.set(
      initX + Math.sin(camYaw) * Math.cos(camPitch) * entryDist,
      initY + Math.sin(camPitch) * entryDist + 3.2,
      initZ + Math.cos(camYaw) * Math.cos(camPitch) * entryDist
    );
    camera.lookAt(initX, initY + 1.35, initZ);
    let isDraggingCam = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let downPointerX = 0;
    let downPointerY = 0;
    let mobileJoyX = 0;
    let mobileJoyY = 0;
    let mobileSprint = false;
    let footstepAccum = 0;
    let lastZone: CareerId | 'plaza' = activeOnlyCareer ?? 'plaza';
    let lastProximityKey = '';
    let telemetryAccum = 0;

    const keys: Record<string, boolean> = {};
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const clickableObjects: THREE.Object3D[] = [
      ...activeAvatarIds.map((id) => npcRigs[id]!.root),
      ...worldHandles.colleagueNpcs.map((c) => c.rig.root),
      ...worldHandles.interactiveDesks.map((d) => d.meshGroup),
    ];

    const findInteractMeta = (obj: THREE.Object3D | null): Record<string, unknown> | null => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (cur.userData?.interactType) return cur.userData;
        cur = cur.parent;
      }
      return null;
    };

    const resolveCollisions = (x: number, z: number): [number, number] => {
      const r = 0.42;
      let nx = THREE.MathUtils.clamp(x, -60, 60);
      let nz = THREE.MathUtils.clamp(z, -60, 60);

      // Keep player cleanly inside the single chosen room deck when in single-career mode
      if (activeOnlyCareer) {
        const d = DISTRICTS[activeOnlyCareer];
        const cx = d.center[0];
        const cz = d.center[2];
        const rotY = Math.atan2(-cx, -cz);
        const dx = nx - cx;
        const dz = nz - cz;
        const cos = Math.cos(rotY);
        const sin = Math.sin(rotY);
        let lx = dx * cos - dz * sin;
        let lz = dx * sin + dz * cos;
        lx = THREE.MathUtils.clamp(lx, -7.35, 7.35);
        lz = THREE.MathUtils.clamp(lz, -6.35, 6.75);
        nx = cx + lx * cos + lz * sin;
        nz = cz - lx * sin + lz * cos;
      }

      for (let i = 0; i < colliders.length; i++) {
        const c = colliders[i];
        const closestX = Math.max(c.minX, Math.min(nx, c.maxX));
        const closestZ = Math.max(c.minZ, Math.min(nz, c.maxZ));
        const dx = nx - closestX;
        const dz = nz - closestZ;
        const distSq = dx * dx + dz * dz;
        if (distSq < r * r) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const push = r - dist;
            nx += (dx / dist) * push;
            nz += (dz / dist) * push;
          } else {
            nx += r;
          }
        }
      }
      return [nx, nz];
    };

    const getNearestInteractable = (): {
      prompt: ProximityPrompt | null;
      avatarId?: AvatarId;
      colleagueId?: string;
      chair?: InteractiveChair;
    } => {
      let bestDist = 4.2;
      let bestAvatar: AvatarId | undefined;
      let bestColleagueId: string | undefined;

      activeAvatarIds.forEach((id) => {
        const av = AVATARS[id];
        const d = Math.hypot(playerPos.x - av.position[0], playerPos.z - av.position[2]);
        if (d < bestDist) {
          bestDist = d;
          bestAvatar = id;
          bestColleagueId = undefined;
        }
      });

      for (const col of worldHandles.colleagueNpcs) {
        const d = Math.hypot(playerPos.x - col.worldPos[0], playerPos.z - col.worldPos[2]);
        if (d < bestDist) {
          bestDist = d;
          bestAvatar = undefined;
          bestColleagueId = col.profile.id;
        }
      }

      if (bestAvatar) {
        const av = AVATARS[bestAvatar];
        return {
          prompt: {
            type: 'avatar',
            id: bestAvatar,
            label: av.name,
            sublabel: propsRef.current.profile.language === 'te' ? av.roleTe : av.roleEn,
            districtId: av.districtId,
          },
          avatarId: bestAvatar,
        };
      }

      if (bestColleagueId) {
        const col = worldHandles.colleagueNpcs.find((c) => c.profile.id === bestColleagueId);
        if (col) {
          return {
            prompt: {
              type: 'avatar',
              id: `col:${col.profile.id}`,
              label: col.profile.name,
              sublabel:
                propsRef.current.profile.language === 'te'
                  ? `${col.profile.roleTe} (సహోద్యోగి)`
                  : `${col.profile.roleEn} · Room Colleague`,
              districtId: col.profile.careerId,
            },
            colleagueId: col.profile.id,
          };
        }
      }

      // Check interactive chairs/desks within 2.3 units
      let bestChair: InteractiveChair | undefined;
      let bestChairDist = 2.35;
      for (const ch of chairs) {
        const d = Math.hypot(playerPos.x - ch.position[0], playerPos.z - ch.position[2]);
        if (d < bestChairDist) {
          bestChairDist = d;
          bestChair = ch;
        }
      }
      if (bestChair) {
        return {
          prompt: {
            type: 'chair',
            id: bestChair.id,
            label: seatedChair ? 'Stand Up' : `Sit & Work · ${bestChair.label}`,
            districtId: bestChair.districtId,
          },
          chair: bestChair,
        };
      }

      return { prompt: null };
    };

    const handleInteractAction = () => {
      const {
        activeDialogueAvatar: dlg,
        activeDialogueColleagueId: dlgCol,
        activeShiftCareer: shift,
        paused: isPaused,
      } = propsRef.current;
      if (dlg || dlgCol || shift || isPaused) return;
      const nearest = getNearestInteractable();
      if (nearest.avatarId) {
        seatedChair = null;
        soundEngine.playClick();
        propsRef.current.onInteractAvatar(nearest.avatarId);
      } else if (nearest.colleagueId) {
        seatedChair = null;
        soundEngine.playClick();
        propsRef.current.onInteractColleague(nearest.colleagueId);
      } else if (nearest.chair) {
        soundEngine.playClick();
        if (seatedChair) {
          seatedChair = null;
        } else {
          seatedChair = nearest.chair;
          playerPos.set(
            nearest.chair.position[0],
            groundYAt(nearest.chair.position[0], nearest.chair.position[2]),
            nearest.chair.position[2]
          );
          playerYaw = nearest.chair.rotationY;
        }
      }
    };

    // Expose imperative handle
    controllerRef.current = {
      teleportToDistrict: (districtId) => {
        seatedChair = null;
        if (districtId === 'plaza') {
          playerPos.set(0, 0, 5.5);
          playerYaw = Math.PI;
          camYaw = 0.52;
          camPitch = 0.52;
          camDistance = 9.0;
        } else {
          const d = DISTRICTS[districtId];
          const sp = d.spawnPoint;
          playerPos.set(sp[0], groundYAt(sp[0], sp[2]), sp[2]);
          playerYaw = Math.atan2(d.center[0] - sp[0], d.center[2] - sp[2]);
          camYaw = playerYaw + Math.PI + 0.68;
          camPitch = 0.56;
          camDistance = 9.4;
        }
        soundEngine.playProximityChime();
      },
      sitAtDistrictChair: (districtId) => {
        const chair = chairs.find((c) => c.districtId === districtId);
        if (!chair) return;
        seatedChair = chair;
        playerPos.set(
          chair.position[0],
          groundYAt(chair.position[0], chair.position[2]),
          chair.position[2]
        );
        playerYaw = chair.rotationY;
        camYaw = chair.rotationY + Math.PI * 0.25;
        soundEngine.playClick();
      },
      toggleSitNearby: () => {
        if (seatedChair) {
          seatedChair = null;
          return;
        }
        const nearest = getNearestInteractable();
        if (nearest.chair) {
          seatedChair = nearest.chair;
          playerPos.set(
            nearest.chair.position[0],
            groundYAt(nearest.chair.position[0], nearest.chair.position[2]),
            nearest.chair.position[2]
          );
          playerYaw = nearest.chair.rotationY;
        }
      },
      setMobileJoystick: (x, y) => {
        mobileJoyX = x;
        mobileJoyY = y;
      },
      setMobileSprint: (s) => {
        mobileSprint = s;
      },
      triggerJump: () => {
        if (isGrounded && !seatedChair) {
          playerVelY = 6.2;
          isGrounded = false;
        }
      },
      triggerInteract: handleInteractAction,
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
      ) {
        return;
      }
      keys[e.code] = true;
      soundEngine.startAmbient();
      if (e.code === 'Space' && isGrounded && !seatedChair && !propsRef.current.paused) {
        playerVelY = 6.2;
        isGrounded = false;
      }
      if (e.code === 'KeyE') {
        handleInteractAction();
      }
      if (e.code === 'KeyF') {
        if (seatedChair) {
          seatedChair = null;
        } else {
          const nearest = getNearestInteractable();
          if (nearest.chair) {
            seatedChair = nearest.chair;
            playerPos.set(
              nearest.chair.position[0],
              groundYAt(nearest.chair.position[0], nearest.chair.position[2]),
              nearest.chair.position[2]
            );
            playerYaw = nearest.chair.rotationY;
          }
        }
      }
      if (e.code === 'KeyV' && lastZone !== 'plaza') {
        propsRef.current.onOpenPortal(lastZone);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };
    const onBlur = () => {
      for (const k of Object.keys(keys)) {
        keys[k] = false;
      }
      isDraggingCam = false;
    };

    const canvas = renderer.domElement;
    let lastHoverRaycastAt = 0;
    const onPointerDown = (e: PointerEvent) => {
      soundEngine.startAmbient();
      isDraggingCam = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      downPointerX = e.clientX;
      downPointerY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (isDraggingCam) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        camYaw -= dx * 0.006;
        camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.005, 0.12, 1.05);
        return;
      }
      if (propsRef.current.paused) {
        canvas.style.cursor = 'default';
        return;
      }
      const now = performance.now();
      if (now - lastHoverRaycastAt < 45) return;
      lastHoverRaycastAt = now;

      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableObjects, true);
      canvas.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };
    const onPointerUp = (e: PointerEvent) => {
      const travel = Math.hypot(e.clientX - downPointerX, e.clientY - downPointerY);
      isDraggingCam = false;
      if (travel >= 6) return;

      const {
        activeDialogueAvatar: dlg,
        activeDialogueColleagueId: dlgCol,
        activeShiftCareer: shift,
        paused: isPaused,
      } = propsRef.current;
      if (dlg || dlgCol || shift || isPaused) return;

      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableObjects, true);
      if (hits.length === 0) return;

      const meta = findInteractMeta(hits[0].object);
      if (!meta) return;

      if (meta.interactType === 'avatar' && typeof meta.interactId === 'string') {
        seatedChair = null;
        soundEngine.playClick();
        propsRef.current.onInteractAvatar(meta.interactId as AvatarId);
      } else if (meta.interactType === 'colleague' && typeof meta.interactId === 'string') {
        seatedChair = null;
        soundEngine.playClick();
        propsRef.current.onInteractColleague(meta.interactId);
      } else if (meta.interactType === 'desk' && typeof meta.interactCareerId === 'string') {
        const cId = meta.interactCareerId as CareerId;
        const chair = chairs.find((c) => c.districtId === cId);
        if (chair) {
          seatedChair = chair;
          playerPos.set(
            chair.position[0],
            groundYAt(chair.position[0], chair.position[2]),
            chair.position[2]
          );
          playerYaw = chair.rotationY;
        }
        soundEngine.playClick();
        propsRef.current.onOpenDeskTask?.(cId);
      }
    };
    const onWheel = (e: WheelEvent) => {
      camDistance = THREE.MathUtils.clamp(camDistance + e.deltaY * 0.004, 3.2, 13.5);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      disposed = true;
    };
    const onContextRestored = () => {
      disposed = false;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    window.addEventListener('resize', onResize);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;
      const {
        activeDialogueAvatar: dlgAvatar,
        activeDialogueColleagueId: dlgColId,
        activeShiftCareer: shiftCareer,
        paused: isPaused,
      } = propsRef.current;
      const someoneTalking = Boolean(dlgAvatar || dlgColId);

      // Animate campus landmarks, holographic career props, swaying plants, motes & beacons
      worldHandles.compassGroup.rotation.y = elapsed * 0.55;
      worldHandles.goalBeacon.position.y = 3.6 + Math.sin(elapsed * 2.5) * 0.35;
      worldHandles.dnaGroup.rotation.y = elapsed * 0.85;
      worldHandles.dnaGroup.position.y = 1.94 + Math.sin(elapsed * 1.6) * 0.08;
      worldHandles.scannerRing.rotation.z = elapsed * 0.65;
      worldHandles.scannerRing.rotation.y = Math.sin(elapsed * 0.45) * 0.14;
      worldHandles.tickerRibbon.rotation.z = elapsed * 0.45;
      worldHandles.roboticArms.forEach((arm, idx) => {
        arm.base.rotation.y = Math.sin(elapsed * 0.95 + idx * 1.6) * 0.82;
        arm.elbow.rotation.z = Math.sin(elapsed * 1.45 + idx) * 0.48;
      });
      worldHandles.serverLeds.forEach((led, idx) => {
        led.visible = Math.sin(elapsed * 6.5 + idx * 1.7) > -0.25;
      });

      worldHandles.floatingOrbiters.forEach((orb, idx) => {
        if (orb.style === 'bars' && orb.children) {
          orb.children.forEach((bar, bIdx) => {
            const h = 0.45 + 0.48 * (0.5 + 0.5 * Math.sin(elapsed * orb.speed + bIdx * 1.05 + idx));
            bar.scale.y = h;
            bar.position.y = h * 0.5;
          });
        } else if (orb.style === 'scale') {
          orb.group.rotation.z = Math.sin(elapsed * orb.speed + idx) * 0.14;
        } else if (orb.style === 'prism') {
          orb.group.position.y = orb.baseY + Math.sin(elapsed * 2.0 + idx) * 0.14;
          orb.group.rotation.y = elapsed * orb.speed;
          orb.group.rotation.z = Math.sin(elapsed * 1.2 + idx) * 0.18;
          if (orb.ringA) orb.ringA.rotation.z = elapsed * orb.speed * 1.4;
          if (orb.ringB) orb.ringB.rotation.x = elapsed * orb.speed * 0.9;
        } else {
          orb.group.position.y = orb.baseY + Math.sin(elapsed * 1.85 + idx) * 0.11;
          orb.group.rotation.y = elapsed * orb.speed * 0.45;
          if (orb.ringA) orb.ringA.rotation.z = elapsed * orb.speed * 1.1;
          if (orb.ringB) {
            orb.ringB.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.7) * 0.25;
            orb.ringB.rotation.y = -elapsed * orb.speed * 0.85;
          }
        }
      });

      worldHandles.swayingPlants.forEach((crown, idx) => {
        crown.rotation.z = Math.sin(elapsed * 1.55 + idx * 1.1) * 0.045;
        crown.rotation.x = Math.cos(elapsed * 1.2 + idx * 0.9) * 0.035;
      });

      worldHandles.pulseNodes.forEach((node, idx) => {
        const pulse = 1 + Math.sin(elapsed * 3.2 + idx * 1.3) * 0.09;
        node.scale.setScalar(pulse);
      });

      if (worldHandles.particleSystem) {
        const { mesh, seeds } = worldHandles.particleSystem;
        for (let i = 0; i < seeds.length; i++) {
          const s = seeds[i];
          const t = elapsed * s.speed + s.phase;
          const rise = ((t * 0.25) % 1.0) * 1.4;
          _scratchObj.position.set(
            s.baseX + Math.cos(t) * s.radius,
            s.baseY + rise - 0.5 + Math.sin(t * 1.8) * 0.12,
            s.baseZ + Math.sin(t * 0.9) * s.radius
          );
          const fadeScale = s.scale * (0.65 + 0.45 * Math.sin(t * 2.4));
          _scratchObj.scale.setScalar(fadeScale);
          _scratchObj.updateMatrix();
          mesh.setMatrixAt(i, _scratchObj.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      }

      worldHandles.questBeacons.forEach((beacon, idx) => {
        const baseY = typeof beacon.userData.baseY === 'number' ? beacon.userData.baseY : 2.0;
        beacon.position.y = baseY + Math.sin(elapsed * 3.1 + idx * 1.1) * 0.1;
        beacon.rotation.y = elapsed * 1.8 + idx;
        beacon.visible = !someoneTalking && !shiftCareer;
      });
      worldHandles.beaconHalos.forEach((halo, idx) => {
        const baseY = typeof halo.userData.baseY === 'number' ? halo.userData.baseY : 2.0;
        halo.position.y = baseY + Math.sin(elapsed * 3.1 + idx * 1.1) * 0.1;
        halo.rotation.z = elapsed * 2.1 + idx;
        halo.rotation.x = Math.PI / 2.6 + Math.sin(elapsed * 1.5 + idx) * 0.22;
        halo.visible = !someoneTalking && !shiftCareer;
      });
      guideBeacons.forEach((beacon, idx) => {
        const baseY = typeof beacon.userData.baseY === 'number' ? beacon.userData.baseY : 2.15;
        beacon.position.y = baseY + Math.sin(elapsed * 3.2 + idx) * 0.1;
        beacon.rotation.y = elapsed * 2.0;
        beacon.visible = !someoneTalking && !shiftCareer;
      });
      guideHalos.forEach((halo, idx) => {
        const baseY = typeof halo.userData.baseY === 'number' ? halo.userData.baseY : 2.15;
        halo.position.y = baseY + Math.sin(elapsed * 3.2 + idx) * 0.1;
        halo.rotation.z = -elapsed * 2.3 + idx;
        halo.rotation.x = Math.PI / 2.5 + Math.cos(elapsed * 1.4 + idx) * 0.2;
        halo.visible = !someoneTalking && !shiftCareer;
      });
      worldHandles.coworkerRigs.forEach((cw, idx) => {
        animateHumanAvatar(cw, dt, elapsed + idx * 1.3, 'work_computer', 0, 'neutral');
      });
      worldHandles.burnoutRigs.forEach((br, idx) => {
        animateHumanAvatar(br, dt, elapsed + idx * 0.9, 'burnout', 0, 'thoughtful');
      });

      // Player Movement (when roaming freely)
      let moveMode: 'idle' | 'walk' | 'sprint' | 'jump' | 'sit' | 'work_computer' | 'talk' = 'idle';

      if (!someoneTalking && !shiftCareer && !isPaused) {
        let inX = mobileJoyX;
        let inZ = mobileJoyY;
        if (keys['KeyW'] || keys['ArrowUp']) inZ -= 1;
        if (keys['KeyS'] || keys['ArrowDown']) inZ += 1;
        if (keys['KeyA'] || keys['ArrowLeft']) inX -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) inX += 1;

        const mag = Math.hypot(inX, inZ);
        if (mag > 0.08) {
          seatedChair = null;
          const normX = inX / Math.max(1, mag);
          const normZ = inZ / Math.max(1, mag);
          const sprinting = Boolean(keys['ShiftLeft'] || keys['ShiftRight'] || mobileSprint);
          const speed = sprinting ? 8.8 : 5.1;

          // Camera-relative movement direction
          const forwardX = -Math.sin(camYaw);
          const forwardZ = -Math.cos(camYaw);
          const rightX = Math.cos(camYaw);
          const rightZ = -Math.sin(camYaw);

          const moveX = forwardX * -normZ + rightX * normX;
          const moveZ = forwardZ * -normZ + rightZ * normX;

          const [resolvedX, resolvedZ] = resolveCollisions(
            playerPos.x + moveX * speed * dt,
            playerPos.z + moveZ * speed * dt
          );
          playerPos.x = resolvedX;
          playerPos.z = resolvedZ;

          const desiredYaw = Math.atan2(moveX, moveZ);
          let diff = desiredYaw - playerYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          playerYaw += diff * (1 - Math.exp(-14 * dt));

          moveMode = sprinting ? 'sprint' : 'walk';

          footstepAccum += dt * (sprinting ? 2.6 : 1.75);
          if (footstepAccum >= 1 && isGrounded) {
            footstepAccum = 0;
            soundEngine.playFootstep(sprinting);
          }
        } else if (seatedChair) {
          moveMode = seatedChair.hasMonitor ? 'work_computer' : 'sit';
        }
      } else if (someoneTalking) {
        moveMode = 'talk';
      }

      // Gravity & Raised Diorama Deck Grounding
      const deckFloorY = groundYAt(playerPos.x, playerPos.z);
      if (!isGrounded) {
        playerVelY -= 17.5 * dt;
        playerPos.y += playerVelY * dt;
        if (playerPos.y <= deckFloorY) {
          playerPos.y = deckFloorY;
          playerVelY = 0;
          isGrounded = true;
        } else {
          moveMode = 'jump';
        }
      } else {
        playerPos.y = THREE.MathUtils.lerp(playerPos.y, deckFloorY, 1 - Math.exp(-16 * dt));
      }

      playerRig.root.visible = !someoneTalking;
      playerRig.root.position.copy(playerPos);
      playerRig.root.rotation.y = playerYaw;
      animateHumanAvatar(playerRig, dt, elapsed, moveMode, 0, 'neutral');

      // Animate active Main Guide(s) + highlight proximity ground rings
      const nearest = getNearestInteractable();
      activeAvatarIds.forEach((id) => {
        const rig = npcRigs[id];
        if (!rig) return;
        const av = AVATARS[id];
        const isTalking = dlgAvatar === id;
        const isHighlighted = nearest.avatarId === id || isTalking;
        if (rig.ringMesh) {
          const mat = rig.ringMesh.material as THREE.MeshBasicMaterial;
          mat.opacity = isTalking ? 0 : isHighlighted ? 0.85 : 0.25;
          const pulse = isHighlighted ? 1.13 + Math.sin(elapsed * 4.0) * 0.06 : 1.0 + Math.sin(elapsed * 2.0) * 0.025;
          rig.ringMesh.scale.setScalar(pulse);
        }
        if (isTalking) {
          const fX = Math.sin(av.rotationY);
          const fZ = Math.cos(av.rotationY);
          const camViewX = rig.root.position.x + fX * 2.0 + fZ * 0.22;
          const camViewZ = rig.root.position.z + fZ * 2.0 - fX * 0.22;
          const angleToCam = Math.atan2(camViewX - rig.root.position.x, camViewZ - rig.root.position.z);
          rig.root.rotation.y = THREE.MathUtils.lerp(rig.root.rotation.y, angleToCam, 0.16);
          animateHumanAvatar(
            rig,
            dt,
            elapsed,
            'talk',
            dialogueLipSyncRef.current,
            dialogueExpressionRef.current
          );
        } else {
          rig.root.rotation.y = THREE.MathUtils.lerp(rig.root.rotation.y, av.rotationY, 0.08);
          animateHumanAvatar(rig, dt, elapsed, 'idle', 0, 'neutral');
        }
      });

      // Animate Room Colleague NPCs + highlight proximity rings
      let activeColHandle: (typeof worldHandles.colleagueNpcs)[number] | undefined;
      for (const col of worldHandles.colleagueNpcs) {
        const isTalking = dlgColId === col.profile.id;
        if (isTalking) activeColHandle = col;
        const isHighlighted = nearest.colleagueId === col.profile.id || isTalking;
        if (col.rig.ringMesh) {
          const mat = col.rig.ringMesh.material as THREE.MeshBasicMaterial;
          mat.opacity = isTalking ? 0 : isHighlighted ? 0.85 : 0.22;
          const pulse = isHighlighted ? 1.13 + Math.sin(elapsed * 4.0) * 0.06 : 1.0 + Math.sin(elapsed * 2.0) * 0.025;
          col.rig.ringMesh.scale.setScalar(pulse);
        }
        if (isTalking) {
          const fX = Math.sin(col.worldRotY);
          const fZ = Math.cos(col.worldRotY);
          const camViewX = col.rig.root.position.x + fX * 1.95 + fZ * 0.2;
          const camViewZ = col.rig.root.position.z + fZ * 1.95 - fX * 0.2;
          const angleToCam = Math.atan2(camViewX - col.rig.root.position.x, camViewZ - col.rig.root.position.z);
          col.rig.root.rotation.y = THREE.MathUtils.lerp(col.rig.root.rotation.y, angleToCam, 0.16);
          animateHumanAvatar(
            col.rig,
            dt,
            elapsed,
            'talk',
            dialogueLipSyncRef.current,
            dialogueExpressionRef.current
          );
        } else {
          col.rig.root.rotation.y = THREE.MathUtils.lerp(col.rig.root.rotation.y, col.worldRotY, 0.08);
          animateHumanAvatar(col.rig, dt, elapsed, 'idle', 0, 'neutral');
        }
      }

      // Zone detection
      let detectedZone: CareerId | 'plaza' = activeOnlyCareer ?? 'plaza';
      if (!activeOnlyCareer) {
        let closestDist = 12.8;
        (Object.keys(DISTRICTS) as CareerId[]).forEach((id) => {
          const d = DISTRICTS[id];
          const dist = Math.hypot(playerPos.x - d.center[0], playerPos.z - d.center[2]);
          if (dist < closestDist) {
            closestDist = dist;
            detectedZone = id;
          }
        });
      }
      if (detectedZone !== lastZone) {
        lastZone = detectedZone;
        propsRef.current.onZoneChange(detectedZone);
      }

      // Proximity notification (throttled on change)
      const proxKey = nearest.prompt ? `${nearest.prompt.type}:${nearest.prompt.id}:${Boolean(seatedChair)}` : '';
      if (proxKey !== lastProximityKey) {
        lastProximityKey = proxKey;
        propsRef.current.onProximityChange(nearest.prompt);
        if (nearest.prompt?.type === 'avatar') {
          soundEngine.playProximityChime();
        }
      }

      // Telemetry update (10Hz for radar mini-map & room task detection)
      telemetryAccum += dt;
      if (telemetryAccum >= 0.09) {
        telemetryAccum = 0;
        propsRef.current.onTelemetryUpdate({
          x: playerPos.x,
          z: playerPos.z,
          yaw: camYaw,
          seated: Boolean(seatedChair),
          seatedDistrict: seatedChair ? seatedChair.districtId : null,
        });
      }

      // Camera Choreography (Smooth Exponential Damping)
      const camDamp = 1 - Math.exp(-9.5 * dt);
      const isTaskSplit = propsRef.current.taskPanelOpen;
      if (dlgAvatar && npcRigs[dlgAvatar]) {
        const av = AVATARS[dlgAvatar];
        const avPos = npcRigs[dlgAvatar]!.root.position;
        const forwardX = Math.sin(av.rotationY);
        const forwardZ = Math.cos(av.rotationY);
        const sideShift = isTaskSplit ? 0.44 : 0;
        const floatLat = Math.cos(elapsed * 0.65) * 0.065;
        const floatY = Math.sin(elapsed * 0.95) * 0.04;
        _camTargetPos.set(
          avPos.x + forwardX * 2.25 + forwardZ * (0.24 + sideShift + floatLat),
          avPos.y + 1.56 + floatY,
          avPos.z + forwardZ * 2.25 - forwardX * (0.24 + sideShift + floatLat)
        );
        _camLookTarget.set(
          avPos.x + forwardZ * sideShift,
          avPos.y + 1.2 + floatY * 0.4,
          avPos.z - forwardX * sideShift
        );

        dialogueFaceLight.intensity = 2.4 + Math.sin(elapsed * 2.2) * 0.15;
        dialogueFaceLight.position.set(
          avPos.x + forwardX * 1.5,
          avPos.y + 2.0,
          avPos.z + forwardZ * 1.5
        );
      } else if (activeColHandle) {
        const cPos = activeColHandle.rig.root.position;
        const forwardX = Math.sin(activeColHandle.worldRotY);
        const forwardZ = Math.cos(activeColHandle.worldRotY);
        const sideShift = isTaskSplit ? 0.44 : 0;
        const floatLat = Math.cos(elapsed * 0.65) * 0.065;
        const floatY = Math.sin(elapsed * 0.95) * 0.04;
        _camTargetPos.set(
          cPos.x + forwardX * 2.2 + forwardZ * (0.22 + sideShift + floatLat),
          cPos.y + 1.56 + floatY,
          cPos.z + forwardZ * 2.2 - forwardX * (0.22 + sideShift + floatLat)
        );
        _camLookTarget.set(
          cPos.x + forwardZ * sideShift,
          cPos.y + 1.2 + floatY * 0.4,
          cPos.z - forwardX * sideShift
        );

        dialogueFaceLight.intensity = 2.4 + Math.sin(elapsed * 2.2) * 0.15;
        dialogueFaceLight.position.set(
          cPos.x + forwardX * 1.45,
          cPos.y + 2.0,
          cPos.z + forwardZ * 1.45
        );
      } else if (shiftCareer) {
        dialogueFaceLight.intensity = 0;
        const center = DISTRICTS[shiftCareer].center;
        _camTargetPos.set(center[0] + 10, 9.5, center[2] + 12);
        _camLookTarget.set(center[0], 1.2, center[2]);
      } else {
        dialogueFaceLight.intensity = 0;
        const horizDist = Math.cos(camPitch) * camDistance;
        const vertDist = Math.sin(camPitch) * camDistance + 1.45;
        const panOffset = isTaskSplit ? 1.8 : 0;
        const rightX = Math.cos(camYaw);
        const rightZ = -Math.sin(camYaw);
        _camTargetPos.set(
          playerPos.x + Math.sin(camYaw) * horizDist + rightX * panOffset,
          playerPos.y + vertDist,
          playerPos.z + Math.cos(camYaw) * horizDist + rightZ * panOffset
        );
        _camLookTarget.set(
          playerPos.x + rightX * panOffset,
          playerPos.y + 1.35,
          playerPos.z + rightZ * panOffset
        );
      }

      camera.position.lerp(_camTargetPos, camDamp);
      camera.lookAt(_camLookTarget);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [onlyCareer, controllerRef, dialogueExpressionRef, dialogueLipSyncRef]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-screen h-screen overflow-hidden cursor-grab active:cursor-grabbing"
      aria-label="CareerVerse 3D Open World Viewport"
    />
  );
}

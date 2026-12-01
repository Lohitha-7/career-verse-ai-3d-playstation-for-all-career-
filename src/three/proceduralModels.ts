import * as THREE from 'three';
import { DISTRICTS, RING_RADIUS } from '../data/careerKnowledge';
import { getColleaguesForCareer, type ColleagueProfile } from '../data/colleagues';
import type {
  AABBCollider,
  AvatarGender,
  CareerId,
  FacialExpression,
  InteractiveChair,
} from '../types/career';
import {
  createDioramaWallSet,
  createDistrictSignTexture,
  createScreenTexture,
  createWhiteboardTexture,
} from './proceduralTextures';

export interface HumanAvatarOptions {
  gender: AvatarGender;
  outfitColor: string;
  accentColor: string;
  skinTone: string;
  hairColor: string;
  hairStyle: 'short' | 'bun' | 'parted' | 'bob';
  hasGlasses?: boolean;
  visorColor?: string;
  contactShadowTexture: THREE.Texture;
}

export interface HumanAvatarRig {
  root: THREE.Group;
  hips: THREE.Group;
  torso: THREE.Group;
  headGroup: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  forearmL: THREE.Group;
  forearmR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  shinL: THREE.Group;
  shinR: THREE.Group;
  eyelidL: THREE.Mesh;
  eyelidR: THREE.Mesh;
  browL: THREE.Mesh;
  browR: THREE.Mesh;
  mouthMesh: THREE.Mesh;
  visorMesh?: THREE.Mesh;
  ringMesh?: THREE.Mesh;
  blinkTimer: number;
  nextBlinkAt: number;
  phaseOffset: number;
}

export function createHumanAvatar(opts: HumanAvatarOptions): HumanAvatarRig {
  const root = new THREE.Group();

  const shadowMat = new THREE.MeshBasicMaterial({
    map: opts.contactShadowTexture,
    transparent: true,
    depthWrite: false,
    opacity: 0.55,
  });
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.015;
  root.add(shadowPlane);

  const skinMat = new THREE.MeshStandardMaterial({ color: opts.skinTone, roughness: 0.62, metalness: 0.0 });
  const outfitMat = new THREE.MeshStandardMaterial({ color: opts.outfitColor, roughness: 0.62, metalness: 0.04 });
  const trouserMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.72, metalness: 0.03 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.48, metalness: 0.12 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: opts.accentColor,
    emissive: opts.accentColor,
    emissiveIntensity: 0.25,
    roughness: 0.35,
    metalness: 0.25,
  });
  const hairMat = new THREE.MeshStandardMaterial({ color: opts.hairColor, roughness: 0.78, metalness: 0.05 });

  const hips = new THREE.Group();
  hips.position.y = 0.88;
  root.add(hips);

  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.2), trouserMat);
  pelvis.castShadow = true;
  hips.add(pelvis);

  const buildLeg = (side: -1 | 1) => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.1, -0.04, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.06, 0.42, 12), trouserMat);
    thigh.position.y = -0.21;
    thigh.castShadow = true;
    legGroup.add(thigh);

    const shinGroup = new THREE.Group();
    shinGroup.position.y = -0.42;
    legGroup.add(shinGroup);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.046, 0.39, 12), trouserMat);
    shin.position.y = -0.19;
    shin.castShadow = true;
    shinGroup.add(shin);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.22), shoeMat);
    shoe.position.set(0, -0.39, 0.04);
    shoe.castShadow = true;
    shinGroup.add(shoe);

    hips.add(legGroup);
    return { legGroup, shinGroup };
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  const torso = new THREE.Group();
  torso.position.y = 0.06;
  hips.add(torso);

  const chestWidth = opts.gender === 'female' ? 0.34 : 0.4;
  const waistScale = opts.gender === 'female' ? 0.82 : 0.92;
  const chest = new THREE.Mesh(
    new THREE.CylinderGeometry(chestWidth * 0.56, chestWidth * 0.46 * waistScale, 0.52, 14),
    outfitMat
  );
  chest.scale.z = 0.62;
  chest.position.y = 0.27;
  chest.castShadow = true;
  torso.add(chest);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.024, 8, 16), outfitMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.53;
  torso.add(collar);

  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.015), accentMat);
  badge.position.set(0.1, 0.34, 0.13);
  torso.add(badge);

  const buildArm = (side: -1 | 1) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(side * (chestWidth * 0.56 + 0.04), 0.48, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), outfitMat);
    armGroup.add(shoulder);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.045, 0.27, 10), outfitMat);
    upperArm.position.y = -0.14;
    upperArm.castShadow = true;
    armGroup.add(upperArm);

    const forearmGroup = new THREE.Group();
    forearmGroup.position.y = -0.27;
    armGroup.add(forearmGroup);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.036, 0.25, 10), outfitMat);
    forearm.position.y = -0.125;
    forearm.castShadow = true;
    forearmGroup.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), skinMat);
    hand.position.y = -0.26;
    forearmGroup.add(hand);

    torso.add(armGroup);
    return { armGroup, forearmGroup };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.11, 12), skinMat);
  neck.position.y = 0.57;
  torso.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.y = 0.72;
  torso.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.15, 22, 20), skinMat);
  cranium.scale.set(0.94, 1.04, 0.96);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Ears for friendly human silhouette in face-to-face close-ups
  const earGeo = new THREE.SphereGeometry(0.034, 10, 10);
  const earL = new THREE.Mesh(earGeo, skinMat);
  earL.scale.set(0.55, 1.0, 0.7);
  earL.position.set(-0.142, -0.01, 0);
  const earR = earL.clone();
  earR.position.x = 0.142;
  headGroup.add(earL, earR);

  // Natural styled hair sitting on upper/back crown so forehead & face stay clean (no helmet look)
  const hairBase = new THREE.Mesh(
    new THREE.SphereGeometry(0.154, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.46),
    hairMat
  );
  hairBase.scale.set(0.96, 1.02, 1.0);
  hairBase.rotation.x = -0.44;
  hairBase.position.set(0, 0.022, -0.018);
  headGroup.add(hairBase);

  if (opts.hairStyle === 'bun') {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 14), hairMat);
    bun.position.set(0, 0.09, -0.145);
    headGroup.add(bun);
  } else if (opts.hairStyle === 'bob') {
    const sideHairL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.15), hairMat);
    sideHairL.position.set(-0.125, -0.01, -0.03);
    const sideHairR = sideHairL.clone();
    sideHairR.position.x = 0.125;
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.07), hairMat);
    backHair.position.set(0, -0.01, -0.12);
    headGroup.add(sideHairL, sideHairR, backHair);
  } else if (opts.hairStyle === 'parted') {
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.058, 0.16), hairMat);
    crest.position.set(0.01, 0.135, 0.01);
    crest.rotation.z = -0.12;
    headGroup.add(crest);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.055, 8), skinMat);
  nose.rotation.x = Math.PI / 2.2;
  nose.position.set(0, -0.01, 0.148);
  headGroup.add(nose);

  const scleraMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.2 });
  const irisMat = new THREE.MeshStandardMaterial({ color: '#1E1B18', roughness: 0.15 });

  const buildEye = (xOffset: number) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(xOffset, 0.022, 0.124);
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), scleraMat);
    sclera.scale.set(1.05, 0.85, 0.6);
    eyeGroup.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), irisMat);
    iris.position.z = 0.011;
    eyeGroup.add(iris);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.044, 0.032), skinMat);
    lid.position.set(0, 0.022, 0.008);
    lid.scale.y = 0.1;
    eyeGroup.add(lid);

    headGroup.add(eyeGroup);
    return lid;
  };

  const eyelidL = buildEye(-0.052);
  const eyelidR = buildEye(0.052);

  const browMat = new THREE.MeshStandardMaterial({ color: opts.hairColor, roughness: 0.8 });
  const browL = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.012, 0.018), browMat);
  browL.position.set(-0.052, 0.058, 0.132);
  const browR = browL.clone();
  browR.position.x = 0.052;
  headGroup.add(browL, browR);

  const mouthMat = new THREE.MeshStandardMaterial({ color: '#B84A54', roughness: 0.45 });
  const mouthMesh = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.014, 0.022), mouthMat);
  mouthMesh.position.set(0, -0.066, 0.134);
  headGroup.add(mouthMesh);

  let visorMesh: THREE.Mesh | undefined;
  if (opts.visorColor) {
    // Subtle collar/pocket pin instead of sci-fi visor over the face so character looks genuinely human
    const pinMat = new THREE.MeshStandardMaterial({
      color: opts.visorColor,
      emissive: opts.visorColor,
      emissiveIntensity: 0.35,
      roughness: 0.25,
    });
    visorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.032, 0.02), pinMat);
    visorMesh.position.set(-0.1, 0.36, 0.125);
    torso.add(visorMesh);
  } else if (opts.hasGlasses) {
    const frameMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.3, metalness: 0.6 });
    const lensL = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.005, 8, 18), frameMat);
    lensL.position.set(-0.052, 0.022, 0.144);
    const lensR = lensL.clone();
    lensR.position.x = 0.052;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.006, 0.006), frameMat);
    bridge.position.set(0, 0.026, 0.144);
    headGroup.add(lensL, lensR, bridge);
  }

  return {
    root,
    hips,
    torso,
    headGroup,
    armL: leftArm.armGroup,
    armR: rightArm.armGroup,
    forearmL: leftArm.forearmGroup,
    forearmR: rightArm.forearmGroup,
    legL: leftLeg.legGroup,
    legR: rightLeg.legGroup,
    shinL: leftLeg.shinGroup,
    shinR: rightLeg.shinGroup,
    eyelidL,
    eyelidR,
    browL,
    browR,
    mouthMesh,
    visorMesh,
    blinkTimer: Math.random() * 2,
    nextBlinkAt: 2.4 + Math.random() * 2.5,
    phaseOffset: Math.random() * Math.PI * 2,
  };
}

export function animateHumanAvatar(
  rig: HumanAvatarRig,
  dt: number,
  elapsed: number,
  mode: 'idle' | 'walk' | 'sprint' | 'jump' | 'sit' | 'work_computer' | 'talk' | 'burnout',
  lipSyncAmp = 0,
  expression: FacialExpression = 'neutral'
) {
  const t = elapsed + rig.phaseOffset;

  rig.blinkTimer += dt;
  let blinkScale = 0.12;
  if (rig.blinkTimer >= rig.nextBlinkAt) {
    const over = rig.blinkTimer - rig.nextBlinkAt;
    if (over < 0.16) {
      blinkScale = Math.sin((over / 0.16) * Math.PI) * 1.15 + 0.12;
    } else {
      rig.blinkTimer = 0;
      rig.nextBlinkAt = 2.6 + Math.random() * 3.0;
    }
  }
  rig.eyelidL.scale.y = blinkScale;
  rig.eyelidR.scale.y = blinkScale;

  let targetBrowY = 0.058;
  let targetBrowRot = 0;
  if (expression === 'encouraging') {
    targetBrowY = 0.068 + Math.sin(t * 3.2) * 0.003;
    targetBrowRot = 0.095;
  } else if (expression === 'thoughtful' || mode === 'burnout') {
    targetBrowY = 0.062;
    targetBrowRot = -0.085;
  } else if (expression === 'serious') {
    targetBrowY = 0.052;
    targetBrowRot = -0.14;
  }
  rig.browL.position.y = THREE.MathUtils.lerp(rig.browL.position.y, targetBrowY, 0.18);
  rig.browR.position.y = THREE.MathUtils.lerp(rig.browR.position.y, targetBrowY, 0.18);
  rig.browL.rotation.z = THREE.MathUtils.lerp(rig.browL.rotation.z, targetBrowRot, 0.18);
  rig.browR.rotation.z = THREE.MathUtils.lerp(rig.browR.rotation.z, -targetBrowRot, 0.18);

  const targetMouthScaleY = 1 + lipSyncAmp * 2.9;
  const targetMouthScaleX =
    expression === 'encouraging' ? 1.16 + lipSyncAmp * 0.12 : 1.0 - lipSyncAmp * 0.08;
  rig.mouthMesh.scale.y = THREE.MathUtils.lerp(rig.mouthMesh.scale.y, targetMouthScaleY, 0.38);
  rig.mouthMesh.scale.x = THREE.MathUtils.lerp(rig.mouthMesh.scale.x, targetMouthScaleX, 0.25);

  const damp = 1 - Math.exp(-12 * dt);

  if (mode === 'sit' || mode === 'work_computer' || mode === 'burnout') {
    rig.hips.position.x = THREE.MathUtils.lerp(rig.hips.position.x, 0, damp);
    rig.hips.position.y = THREE.MathUtils.lerp(rig.hips.position.y, 0.56, damp);
    rig.hips.rotation.y = THREE.MathUtils.lerp(rig.hips.rotation.y, 0, damp);
    rig.hips.rotation.z = THREE.MathUtils.lerp(rig.hips.rotation.z, 0, damp);
    rig.legL.rotation.x = THREE.MathUtils.lerp(rig.legL.rotation.x, -1.48, damp);
    rig.legR.rotation.x = THREE.MathUtils.lerp(rig.legR.rotation.x, -1.48, damp);
    rig.shinL.rotation.x = THREE.MathUtils.lerp(rig.shinL.rotation.x, 1.48, damp);
    rig.shinR.rotation.x = THREE.MathUtils.lerp(rig.shinR.rotation.x, 1.48, damp);
    rig.torso.position.y = THREE.MathUtils.lerp(rig.torso.position.y, 0.06, damp);
    rig.torso.rotation.z = THREE.MathUtils.lerp(rig.torso.rotation.z, 0, damp);

    if (mode === 'burnout') {
      const sigh = Math.sin(t * 1.55) * 0.036;
      const headWeary = Math.sin(t * 0.75) * 0.14;
      rig.torso.rotation.x = THREE.MathUtils.lerp(rig.torso.rotation.x, 0.52 + sigh, damp);
      rig.torso.rotation.y = THREE.MathUtils.lerp(rig.torso.rotation.y, Math.sin(t * 0.5) * 0.04, damp);
      rig.armL.rotation.x = THREE.MathUtils.lerp(rig.armL.rotation.x, -0.95 + sigh * 0.5, damp);
      rig.armR.rotation.x = THREE.MathUtils.lerp(rig.armR.rotation.x, -0.95 + sigh * 0.5, damp);
      rig.armL.rotation.z = THREE.MathUtils.lerp(rig.armL.rotation.z, -0.06, damp);
      rig.armR.rotation.z = THREE.MathUtils.lerp(rig.armR.rotation.z, 0.06, damp);
      rig.forearmL.rotation.x = THREE.MathUtils.lerp(rig.forearmL.rotation.x, -1.15, damp);
      rig.forearmR.rotation.x = THREE.MathUtils.lerp(rig.forearmR.rotation.x, -1.15, damp);
      rig.headGroup.rotation.x = THREE.MathUtils.lerp(rig.headGroup.rotation.x, 0.45 + sigh * 1.1, damp);
      rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, headWeary, damp);
      rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, Math.sin(t * 0.9) * 0.06, damp);
      return;
    }

    rig.torso.rotation.x = THREE.MathUtils.lerp(
      rig.torso.rotation.x,
      mode === 'work_computer' ? 0.14 + Math.sin(t * 2.8) * 0.015 : 0.04,
      damp
    );
    if (mode === 'work_computer') {
      const typeL = Math.sin(t * 15) * 0.075;
      const typeR = Math.sin(t * 15 + 2.1) * 0.075;
      const scanHead = Math.sin(t * 1.15) * 0.14;
      rig.torso.rotation.y = THREE.MathUtils.lerp(rig.torso.rotation.y, scanHead * 0.32, damp);
      rig.armL.rotation.x = THREE.MathUtils.lerp(rig.armL.rotation.x, -0.78 + typeL * 0.7, damp);
      rig.armR.rotation.x = THREE.MathUtils.lerp(rig.armR.rotation.x, -0.78 + typeR * 0.7, damp);
      rig.armL.rotation.z = THREE.MathUtils.lerp(rig.armL.rotation.z, -0.08, damp);
      rig.armR.rotation.z = THREE.MathUtils.lerp(rig.armR.rotation.z, 0.08, damp);
      rig.forearmL.rotation.x = THREE.MathUtils.lerp(rig.forearmL.rotation.x, -0.68 + typeL * 1.6, damp);
      rig.forearmR.rotation.x = THREE.MathUtils.lerp(rig.forearmR.rotation.x, -0.68 + typeR * 1.6, damp);
      rig.headGroup.rotation.x = THREE.MathUtils.lerp(rig.headGroup.rotation.x, 0.11 + Math.sin(t * 2.2) * 0.03, damp);
      rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, scanHead, damp);
      rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, -scanHead * 0.18, damp);
    } else {
      rig.torso.rotation.y = THREE.MathUtils.lerp(rig.torso.rotation.y, 0, damp);
      rig.armL.rotation.x = THREE.MathUtils.lerp(rig.armL.rotation.x, -0.35, damp);
      rig.armR.rotation.x = THREE.MathUtils.lerp(rig.armR.rotation.x, -0.35, damp);
      rig.armL.rotation.z = THREE.MathUtils.lerp(rig.armL.rotation.z, -0.05, damp);
      rig.armR.rotation.z = THREE.MathUtils.lerp(rig.armR.rotation.z, 0.05, damp);
      rig.forearmL.rotation.x = THREE.MathUtils.lerp(rig.forearmL.rotation.x, -0.7, damp);
      rig.forearmR.rotation.x = THREE.MathUtils.lerp(rig.forearmR.rotation.x, -0.7, damp);
      rig.headGroup.rotation.x = THREE.MathUtils.lerp(rig.headGroup.rotation.x, Math.sin(t * 1.3) * 0.03, damp);
      rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, Math.sin(t * 0.8) * 0.07, damp);
      rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, 0, damp);
    }
    return;
  }

  if (mode === 'walk' || mode === 'sprint') {
    const freq = mode === 'sprint' ? 12.5 : 8.5;
    const amp = mode === 'sprint' ? 0.68 : 0.45;
    const swing = Math.sin(elapsed * freq) * amp;
    const strideBounce = Math.abs(Math.sin(elapsed * freq)) * (mode === 'sprint' ? 0.052 : 0.036);
    const hipTwist = Math.sin(elapsed * freq) * (mode === 'sprint' ? 0.14 : 0.09);

    rig.hips.position.x = THREE.MathUtils.lerp(rig.hips.position.x, 0, damp);
    rig.hips.position.y = 0.88 + strideBounce;
    rig.hips.rotation.y = hipTwist;
    rig.hips.rotation.z = Math.cos(elapsed * freq) * 0.035;
    rig.legL.rotation.x = swing;
    rig.legR.rotation.x = -swing;
    rig.shinL.rotation.x = Math.max(0.06, -swing * 0.72 + 0.1);
    rig.shinR.rotation.x = Math.max(0.06, swing * 0.72 + 0.1);
    rig.torso.position.y = 0.06;
    rig.torso.rotation.x = THREE.MathUtils.lerp(rig.torso.rotation.x, mode === 'sprint' ? 0.16 : 0.06, damp);
    rig.torso.rotation.y = -hipTwist * 1.15;
    rig.torso.rotation.z = THREE.MathUtils.lerp(rig.torso.rotation.z, -Math.cos(elapsed * freq) * 0.03, damp);
    rig.armL.rotation.x = -swing * 0.9;
    rig.armR.rotation.x = swing * 0.9;
    rig.armL.rotation.z = THREE.MathUtils.lerp(rig.armL.rotation.z, -0.09, damp);
    rig.armR.rotation.z = THREE.MathUtils.lerp(rig.armR.rotation.z, 0.09, damp);
    rig.forearmL.rotation.x = mode === 'sprint' ? -0.78 - Math.max(0, -swing) * 0.35 : -0.38;
    rig.forearmR.rotation.x = mode === 'sprint' ? -0.78 - Math.max(0, swing) * 0.35 : -0.38;
    rig.headGroup.rotation.x = THREE.MathUtils.lerp(rig.headGroup.rotation.x, mode === 'sprint' ? -0.06 : 0, damp);
    rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, hipTwist * 0.35, damp);
    rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, 0, damp);
  } else if (mode === 'jump') {
    rig.hips.position.x = THREE.MathUtils.lerp(rig.hips.position.x, 0, damp);
    rig.hips.position.y = THREE.MathUtils.lerp(rig.hips.position.y, 0.88, damp);
    rig.hips.rotation.y = THREE.MathUtils.lerp(rig.hips.rotation.y, 0, damp);
    rig.hips.rotation.z = THREE.MathUtils.lerp(rig.hips.rotation.z, 0, damp);
    rig.torso.position.y = THREE.MathUtils.lerp(rig.torso.position.y, 0.06, damp);
    rig.torso.rotation.x = THREE.MathUtils.lerp(rig.torso.rotation.x, -0.06, damp);
    rig.torso.rotation.y = THREE.MathUtils.lerp(rig.torso.rotation.y, 0, damp);
    rig.torso.rotation.z = THREE.MathUtils.lerp(rig.torso.rotation.z, 0, damp);
    rig.legL.rotation.x = THREE.MathUtils.lerp(rig.legL.rotation.x, -0.45, damp);
    rig.legR.rotation.x = THREE.MathUtils.lerp(rig.legR.rotation.x, 0.28, damp);
    rig.shinL.rotation.x = THREE.MathUtils.lerp(rig.shinL.rotation.x, 0.65, damp);
    rig.shinR.rotation.x = THREE.MathUtils.lerp(rig.shinR.rotation.x, 0.22, damp);
    rig.armL.rotation.x = THREE.MathUtils.lerp(rig.armL.rotation.x, -1.05, damp);
    rig.armR.rotation.x = THREE.MathUtils.lerp(rig.armR.rotation.x, -1.05, damp);
    rig.armL.rotation.z = THREE.MathUtils.lerp(rig.armL.rotation.z, -0.34, damp);
    rig.armR.rotation.z = THREE.MathUtils.lerp(rig.armR.rotation.z, 0.34, damp);
    rig.forearmL.rotation.x = THREE.MathUtils.lerp(rig.forearmL.rotation.x, -0.45, damp);
    rig.forearmR.rotation.x = THREE.MathUtils.lerp(rig.forearmR.rotation.x, -0.45, damp);
    rig.headGroup.rotation.x = THREE.MathUtils.lerp(rig.headGroup.rotation.x, -0.1, damp);
    rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, 0, damp);
    rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, 0, damp);
  } else if (mode === 'talk' || lipSyncAmp > 0.05) {
    // Expressive story-driven dialogue kinematics: asymmetric hand gestures, torso lean, head nods & tilts
    const phrase = 0.5 + 0.5 * Math.sin(t * 1.45);
    const beatA = Math.sin(t * 4.2);
    const beatB = Math.cos(t * 3.1);
    const speechBoost = 0.55 + Math.min(1, lipSyncAmp * 1.8) * 0.65;

    rig.hips.position.x = THREE.MathUtils.lerp(rig.hips.position.x, Math.sin(t * 0.9) * 0.018, damp);
    rig.hips.position.y = THREE.MathUtils.lerp(rig.hips.position.y, 0.88 + Math.sin(t * 2.1) * 0.008, damp);
    rig.hips.rotation.y = THREE.MathUtils.lerp(rig.hips.rotation.y, Math.sin(t * 1.1) * 0.04, damp);
    rig.hips.rotation.z = THREE.MathUtils.lerp(rig.hips.rotation.z, Math.sin(t * 0.9) * 0.025, damp);
    rig.legL.rotation.x = THREE.MathUtils.lerp(rig.legL.rotation.x, -0.04, damp);
    rig.legR.rotation.x = THREE.MathUtils.lerp(rig.legR.rotation.x, 0.04, damp);
    rig.shinL.rotation.x = THREE.MathUtils.lerp(rig.shinL.rotation.x, 0.04, damp);
    rig.shinR.rotation.x = THREE.MathUtils.lerp(rig.shinR.rotation.x, 0.02, damp);

    rig.torso.position.y = 0.06 + Math.sin(t * 2.3) * 0.012;
    rig.torso.rotation.x = THREE.MathUtils.lerp(rig.torso.rotation.x, 0.065 + Math.sin(t * 2.6) * 0.02, damp);
    rig.torso.rotation.y = THREE.MathUtils.lerp(rig.torso.rotation.y, Math.sin(t * 1.45) * 0.09, damp);
    rig.torso.rotation.z = THREE.MathUtils.lerp(rig.torso.rotation.z, Math.cos(t * 1.3) * 0.035, damp);

    // Lead-hand gesture trades naturally between left and right hand
    const armLX = -0.32 - phrase * 0.34 * speechBoost + beatA * 0.14 * speechBoost;
    const armRX = -0.32 - (1 - phrase) * 0.36 * speechBoost + beatB * 0.14 * speechBoost;
    const armLZ = -0.1 - phrase * 0.16 * speechBoost;
    const armRZ = 0.1 + (1 - phrase) * 0.16 * speechBoost;

    rig.armL.rotation.x = THREE.MathUtils.lerp(rig.armL.rotation.x, armLX, damp);
    rig.armR.rotation.x = THREE.MathUtils.lerp(rig.armR.rotation.x, armRX, damp);
    rig.armL.rotation.z = THREE.MathUtils.lerp(rig.armL.rotation.z, armLZ, damp);
    rig.armR.rotation.z = THREE.MathUtils.lerp(rig.armR.rotation.z, armRZ, damp);
    rig.forearmL.rotation.x = THREE.MathUtils.lerp(
      rig.forearmL.rotation.x,
      -0.78 - phrase * 0.25 + beatB * 0.12,
      damp
    );
    rig.forearmR.rotation.x = THREE.MathUtils.lerp(
      rig.forearmR.rotation.x,
      -0.78 - (1 - phrase) * 0.25 - beatA * 0.12,
      damp
    );

    rig.headGroup.rotation.x = THREE.MathUtils.lerp(
      rig.headGroup.rotation.x,
      Math.sin(t * 4.4) * 0.055 * speechBoost - 0.02,
      damp
    );
    rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, Math.sin(t * 1.85) * 0.1, damp);
    rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, Math.cos(t * 1.45) * 0.065, damp);
  } else {
    // Organic living idle: subtle hip weight shift, chest breathing, relaxed arms, attentive look
    const breath = Math.sin(t * 1.85) * 0.018;
    const sway = Math.sin(t * 0.85);
    rig.hips.position.x = THREE.MathUtils.lerp(rig.hips.position.x, sway * 0.018, damp);
    rig.hips.position.y = THREE.MathUtils.lerp(rig.hips.position.y, 0.88, damp);
    rig.hips.rotation.y = THREE.MathUtils.lerp(rig.hips.rotation.y, sway * 0.03, damp);
    rig.hips.rotation.z = THREE.MathUtils.lerp(rig.hips.rotation.z, sway * 0.025, damp);
    rig.torso.position.y = 0.06 + breath;
    rig.torso.rotation.x = THREE.MathUtils.lerp(rig.torso.rotation.x, breath * 0.8, damp);
    rig.torso.rotation.y = THREE.MathUtils.lerp(rig.torso.rotation.y, -sway * 0.035, damp);
    rig.torso.rotation.z = THREE.MathUtils.lerp(rig.torso.rotation.z, -sway * 0.02, damp);
    rig.legL.rotation.x = THREE.MathUtils.lerp(rig.legL.rotation.x, -0.02, damp);
    rig.legR.rotation.x = THREE.MathUtils.lerp(rig.legR.rotation.x, 0.02, damp);
    rig.shinL.rotation.x = THREE.MathUtils.lerp(rig.shinL.rotation.x, 0.02, damp);
    rig.shinR.rotation.x = THREE.MathUtils.lerp(rig.shinR.rotation.x, 0.02, damp);
    rig.armL.rotation.x = THREE.MathUtils.lerp(rig.armL.rotation.x, 0.03 + Math.sin(t * 1.85) * 0.035, damp);
    rig.armR.rotation.x = THREE.MathUtils.lerp(rig.armR.rotation.x, -0.03 - Math.sin(t * 1.85) * 0.035, damp);
    rig.armL.rotation.z = THREE.MathUtils.lerp(rig.armL.rotation.z, -0.065 - breath * 0.4, damp);
    rig.armR.rotation.z = THREE.MathUtils.lerp(rig.armR.rotation.z, 0.065 + breath * 0.4, damp);
    rig.forearmL.rotation.x = THREE.MathUtils.lerp(rig.forearmL.rotation.x, -0.18 + Math.cos(t * 1.4) * 0.03, damp);
    rig.forearmR.rotation.x = THREE.MathUtils.lerp(rig.forearmR.rotation.x, -0.18 - Math.cos(t * 1.4) * 0.03, damp);
    rig.headGroup.rotation.x = THREE.MathUtils.lerp(rig.headGroup.rotation.x, Math.sin(t * 1.1) * 0.03, damp);
    rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, Math.sin(t * 0.65) * 0.11, damp);
    rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, Math.cos(t * 0.75) * 0.04, damp);
  }
}

export function createErgonomicChair(color = '#1E293B', accent = '#38BDF8'): THREE.Group {
  const g = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.25, metalness: 0.85 });
  const fabricMat = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05 });
  const trimMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.4, metalness: 0.5 });

  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.34), metalMat);
    leg.position.set(Math.sin(angle) * 0.16, 0.06, Math.cos(angle) * 0.16);
    leg.rotation.y = angle;
    g.add(leg);
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.38, 10), metalMat);
  stem.position.y = 0.25;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.5), fabricMat);
  seat.position.y = 0.46;
  seat.castShadow = true;
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.58, 0.07), fabricMat);
  backrest.position.set(0, 0.78, -0.22);
  backrest.rotation.x = -0.08;
  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.06), trimMat);
  headrest.position.set(0, 1.12, -0.24);
  g.add(stem, seat, backrest, headrest);
  return g;
}

export function createPottedPlant(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const potMat = new THREE.MeshStandardMaterial({ color: '#D96B43', roughness: 0.58 });
  const soilMat = new THREE.MeshStandardMaterial({ color: '#3F2E21', roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#2F855A', roughness: 0.52 });
  const leafMatLight = new THREE.MeshStandardMaterial({ color: '#48BB78', roughness: 0.48 });

  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.13 * scale, 0.28 * scale, 12), potMat);
  pot.position.y = 0.14 * scale;
  pot.castShadow = true;
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * scale, 0.16 * scale, 0.04 * scale, 12), soilMat);
  soil.position.y = 0.27 * scale;
  g.add(pot, soil);

  const crownGroup = new THREE.Group();
  crownGroup.position.y = 0.28 * scale;
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.115 * scale, 8, 8),
      i % 2 === 0 ? leafMat : leafMatLight
    );
    leaf.scale.set(0.65, 1.38, 0.45);
    leaf.position.set(Math.cos(angle) * 0.1 * scale, (0.09 + (i % 2) * 0.08) * scale, Math.sin(angle) * 0.1 * scale);
    leaf.rotation.z = Math.cos(angle) * -0.45;
    leaf.rotation.x = Math.sin(angle) * 0.45;
    crownGroup.add(leaf);
  }
  g.add(crownGroup);
  g.userData.plantCrown = crownGroup;
  return g;
}

export function createPaperStack(layers = 4): THREE.Group {
  const g = new THREE.Group();
  const paperMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.72 });
  const inkMat = new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.8 });
  for (let i = 0; i < layers; i++) {
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.055, 0.24), i % 2 === 0 ? paperMat : inkMat);
    sheet.position.set(((i % 3) - 1) * 0.012, 0.028 + i * 0.056, ((i % 2) - 0.5) * 0.01);
    sheet.rotation.y = (i % 2 === 0 ? 1 : -1) * 0.06;
    sheet.castShadow = true;
    g.add(sheet);
  }
  return g;
}

export function createCoffeeMug(color = '#F59E0B'): THREE.Group {
  const g = new THREE.Group();
  const mugMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35 });
  const coffeeMat = new THREE.MeshStandardMaterial({ color: '#3B2314', roughness: 0.2 });
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.045, 0.11, 12), mugMat);
  cup.position.y = 0.055;
  const brew = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.01, 12), coffeeMat);
  brew.position.y = 0.106;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.008, 6, 12), mugMat);
  handle.position.set(0.05, 0.06, 0);
  g.add(cup, brew, handle);
  return g;
}

export function createWorkstationDesk(
  screenTexA: THREE.Texture,
  screenTexB: THREE.Texture,
  accent: string,
  crunchStyle = false
): THREE.Group {
  const g = new THREE.Group();
  // Warm honey-oak clay diorama desk matching image_de3ec071.png
  const topMat = new THREE.MeshStandardMaterial({ color: '#D49A6A', roughness: 0.48, metalness: 0.04 });
  const legMat = new THREE.MeshStandardMaterial({ color: '#B47B4E', roughness: 0.52, metalness: 0.04 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.38, metalness: 0.2 });
  const darkRimMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4, metalness: 0.3 });
  const screenMatA = new THREE.MeshBasicMaterial({ map: screenTexA });
  const screenMatB = new THREE.MeshBasicMaterial({ map: screenTexB });

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.08, 0.9), topMat);
  top.position.y = 0.75;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  [
    [-0.78, -0.34],
    [0.78, -0.34],
    [-0.78, 0.34],
    [0.78, 0.34],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.72, 10), legMat);
    leg.position.set(lx, 0.36, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  const buildMonitor = (x: number, rotY: number, mat: THREE.Material) => {
    const mGroup = new THREE.Group();
    mGroup.position.set(x, 0.79, -0.2);
    mGroup.rotation.y = rotY;
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.046, 0.18, 10), bezelMat);
    stand.position.y = 0.09;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.43, 0.04), bezelMat);
    panel.position.y = 0.34;
    const display = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.38), mat);
    display.position.set(0, 0.34, 0.022);
    mGroup.add(stand, panel, display);
    g.add(mGroup);
  };
  buildMonitor(-0.36, 0.14, screenMatA);
  buildMonitor(0.36, -0.14, screenMatB);

  const kb = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.022, 0.15), bezelMat);
  kb.position.set(-0.04, 0.8, 0.14);
  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.022, 0.1), darkRimMat);
  mouse.position.set(0.28, 0.8, 0.14);
  g.add(kb, mouse);

  if (crunchStyle) {
    // Stacks of papers + multiple coffee mugs just like the center burnout desk in image_de3ec071.png
    const stackL = createPaperStack(6);
    stackL.position.set(-0.68, 0.79, 0.14);
    const stackR = createPaperStack(4);
    stackR.position.set(0.68, 0.79, 0.18);
    const mug1 = createCoffeeMug('#F97316');
    mug1.position.set(0.44, 0.79, 0.25);
    const mug2 = createCoffeeMug('#FACC15');
    mug2.position.set(-0.38, 0.79, 0.27);
    const floorStack = createPaperStack(7);
    floorStack.position.set(-0.62, 0, 0.58);
    g.add(stackL, stackR, mug1, mug2, floorStack);
  } else {
    const miniPlant = createPottedPlant(0.5);
    miniPlant.position.set(0.72, 0.79, 0.22);
    const mug = createCoffeeMug(accent);
    mug.position.set(-0.68, 0.79, 0.2);
    const notePad = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.03, 0.28),
      new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.7 })
    );
    notePad.position.set(-0.46, 0.805, 0.2);
    g.add(miniPlant, mug, notePad);
  }

  return g;
}

function localToWorld(cx: number, cz: number, rotY: number, lx: number, lz: number): [number, number] {
  return [
    cx + lx * Math.cos(rotY) + lz * Math.sin(rotY),
    cz - lx * Math.sin(rotY) + lz * Math.cos(rotY),
  ];
}

function addRotatedBoxCollider(
  colliders: AABBCollider[],
  cx: number,
  cz: number,
  rotY: number,
  lx: number,
  lz: number,
  w: number,
  d: number
) {
  const hw = w / 2;
  const hd = d / 2;
  const pts = [
    localToWorld(cx, cz, rotY, lx - hw, lz - hd),
    localToWorld(cx, cz, rotY, lx + hw, lz - hd),
    localToWorld(cx, cz, rotY, lx - hw, lz + hd),
    localToWorld(cx, cz, rotY, lx + hw, lz + hd),
  ];
  colliders.push({
    minX: Math.min(...pts.map((p) => p[0])),
    maxX: Math.max(...pts.map((p) => p[0])),
    minZ: Math.min(...pts.map((p) => p[1])),
    maxZ: Math.max(...pts.map((p) => p[1])),
  });
}

export interface InteractiveColleagueHandle {
  profile: ColleagueProfile;
  rig: HumanAvatarRig;
  worldPos: [number, number, number];
  worldRotY: number;
}

export interface InteractiveDeskHandle {
  careerId: CareerId;
  label: string;
  meshGroup: THREE.Group;
}

export interface FloatingOrbiterHandle {
  group: THREE.Group;
  ringA?: THREE.Object3D;
  ringB?: THREE.Object3D;
  children?: THREE.Object3D[];
  baseY: number;
  speed: number;
  style: 'orbit' | 'bars' | 'scale' | 'prism';
}

export interface ParticleSeed {
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  radius: number;
  phase: number;
  scale: number;
}

export interface WorldAnimationHandles {
  compassGroup: THREE.Group;
  goalBeacon: THREE.Mesh;
  serverLeds: THREE.Mesh[];
  dnaGroup: THREE.Group;
  scannerRing: THREE.Mesh;
  roboticArms: { base: THREE.Group; elbow: THREE.Group }[];
  tickerRibbon: THREE.Mesh;
  coworkerRigs: HumanAvatarRig[];
  burnoutRigs: HumanAvatarRig[];
  colleagueNpcs: InteractiveColleagueHandle[];
  questBeacons: THREE.Mesh[];
  beaconHalos: THREE.Mesh[];
  swayingPlants: THREE.Object3D[];
  floatingOrbiters: FloatingOrbiterHandle[];
  pulseNodes: THREE.Mesh[];
  particleSystem: { mesh: THREE.InstancedMesh; seeds: ParticleSeed[] } | null;
  interactiveDesks: InteractiveDeskHandle[];
}

export function buildCareerVerseWorld(
  scene: THREE.Scene,
  anisotropy: number,
  targetCareer: string,
  colliders: AABBCollider[],
  chairs: InteractiveChair[],
  contactShadowTexture: THREE.Texture,
  onlyCareer?: CareerId | null
): WorldAnimationHandles {
  const frameMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.45, metalness: 0.3 });
  const wallMat = new THREE.MeshStandardMaterial({ color: '#26448A', roughness: 0.52, metalness: 0.04 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#7DD3FC',
    roughness: 0.15,
    metalness: 0.05,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });

  // 1. CENTRAL SPAWN PLAZA (only built when exploring the full multi-room campus)
  const plazaGroup = new THREE.Group();
  const compassGroup = new THREE.Group();
  const goalBeacon = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 1.3, 4),
    new THREE.MeshBasicMaterial({ color: '#00F5D4' })
  );

  if (!onlyCareer) {
    const plazaBase = new THREE.Mesh(
      new THREE.CylinderGeometry(8.5, 9.0, 0.14, 48),
      new THREE.MeshStandardMaterial({ color: '#F1F5F9', roughness: 0.45, metalness: 0.08 })
    );
    plazaBase.position.y = 0.07;
    plazaBase.receiveShadow = true;
    plazaGroup.add(plazaBase);
    compassGroup.position.set(0, 1.85, 0);
    const coreOct = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.85, 0),
      new THREE.MeshStandardMaterial({ color: '#38BDF8', emissive: '#00F5D4', emissiveIntensity: 0.65, roughness: 0.2, metalness: 0.85 })
    );
    const orbitRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.04, 12, 48), new THREE.MeshBasicMaterial({ color: '#00F5D4' }));
    const orbitRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.03, 12, 48), new THREE.MeshBasicMaterial({ color: '#A855F7' }));
    orbitRing2.rotation.x = Math.PI / 3;
    compassGroup.add(coreOct, orbitRing1, orbitRing2);
    plazaGroup.add(compassGroup);
    colliders.push({ minX: -1.4, maxX: 1.4, minZ: -1.4, maxZ: 1.4 });

    const targetDist = targetCareer !== 'unsure' && targetCareer in DISTRICTS
      ? DISTRICTS[targetCareer as CareerId]
      : DISTRICTS.software;
    goalBeacon.position.set(
      Math.cos(targetDist.angleRad) * 6.5,
      3.6,
      Math.sin(targetDist.angleRad) * 6.5
    );
    goalBeacon.lookAt(targetDist.center[0], 3.6, targetDist.center[2]);
    goalBeacon.rotateX(Math.PI / 2);
    plazaGroup.add(goalBeacon);

    // Radial pathways from Plaza to all 10 Career Hubs
    (Object.keys(DISTRICTS) as CareerId[]).forEach((id) => {
      const d = DISTRICTS[id];
      const pathLen = RING_RADIUS - 14;
      const strip = new THREE.Mesh(
        new THREE.PlaneGeometry(1.8, pathLen),
        new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: 0.28 })
      );
      strip.rotation.x = -Math.PI / 2;
      strip.rotation.z = -d.angleRad + Math.PI / 2;
      strip.position.set(
        Math.cos(d.angleRad) * (pathLen / 2 + 5),
        0.025,
        Math.sin(d.angleRad) * (pathLen / 2 + 5)
      );
      plazaGroup.add(strip);
    });

    // Campus trees on mid-ring
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#332924', roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#134E4A', roughness: 0.75 });
    for (let i = 0; i < 10; i++) {
      const a = ((i + 0.5) / 10) * Math.PI * 2;
      const tx = Math.cos(a) * 19;
      const tz = Math.sin(a) * 19;
      const tree = new THREE.Group();
      tree.position.set(tx, 0, tz);
      const planter = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.36, 12), frameMat);
      planter.position.y = 0.18;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 2.0, 10), trunkMat);
      trunk.position.y = 1.2;
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), leafMat);
      crown.position.y = 2.6;
      tree.add(planter, trunk, crown);
      plazaGroup.add(tree);
      colliders.push({ minX: tx - 1.0, maxX: tx + 1.0, minZ: tz - 1.0, maxZ: tz + 1.0 });
    }
    scene.add(plazaGroup);
  }

  // Shared screen textures
  const codeTex = createScreenTexture('PROD_SERVICE.TS', '#00F5D4', 'code', anisotropy);
  const sqlTex = createScreenTexture('SQL CHURN COHORTS', '#38BDF8', 'analytics', anisotropy);
  const ecgTex = createScreenTexture('ICU TELEMETRY', '#10B981', 'ecg', anisotropy);
  const marketTex = createScreenTexture('RUNWAY & P&L', '#F59E0B', 'market', anisotropy);
  const socTex = createScreenTexture('SIEM THREAT FEED', '#F43F5E', 'soc', anisotropy);
  const cadTex = createScreenTexture('3D BIM / CAD', '#A855F7', 'cad', anisotropy);

  const serverLeds: THREE.Mesh[] = [];
  let dnaGroup = new THREE.Group();
  let scannerRing = new THREE.Mesh();
  const roboticArms: { base: THREE.Group; elbow: THREE.Group }[] = [];
  let tickerRibbon = new THREE.Mesh();
  const coworkerRigs: HumanAvatarRig[] = [];
  const burnoutRigs: HumanAvatarRig[] = [];
  const colleagueNpcs: InteractiveColleagueHandle[] = [];
  const questBeacons: THREE.Mesh[] = [];
  const beaconHalos: THREE.Mesh[] = [];
  const swayingPlants: THREE.Object3D[] = [];
  const floatingOrbiters: FloatingOrbiterHandle[] = [];
  const pulseNodes: THREE.Mesh[] = [];
  const particleSeeds: ParticleSeed[] = [];
  const interactiveDesks: InteractiveDeskHandle[] = [];

  const coworkerTemplates = [
    { gender: 'male' as const, outfit: '#38BDF8', hair: '#1E293B', skin: '#D69E7A', style: 'parted' as const },
    { gender: 'female' as const, outfit: '#A855F7', hair: '#2D1B12', skin: '#C6865E', style: 'bun' as const },
    { gender: 'male' as const, outfit: '#FACC15', hair: '#18181B', skin: '#B97852', style: 'short' as const },
    { gender: 'female' as const, outfit: '#34D399', hair: '#1F2937', skin: '#D69E7A', style: 'bob' as const },
  ];

  // Warm, bright pastel & sunlit studio palettes per career (matching cozy isometric diorama references)
  const DIORAMA_DECK_COLORS: Record<CareerId, { deck: string; wall: string; accentBlock: string }> = {
    software: { deck: '#D6EFEA', wall: '#DCE7F3', accentBlock: '#F97343' },
    datascience: { deck: '#DBEAFE', wall: '#E5ECF6', accentBlock: '#8B5CF6' },
    doctor: { deck: '#D8F3EC', wall: '#EEF6F4', accentBlock: '#F59E0B' },
    civil: { deck: '#F5E7CE', wall: '#F2ECE1', accentBlock: '#38BDF8' },
    mechanical: { deck: '#EAE4F7', wall: '#ECEAF3', accentBlock: '#14B8A6' },
    cybersecurity: { deck: '#F9E0E6', wall: '#EFE9EE', accentBlock: '#F59E0B' },
    teacher: { deck: '#F6E8C8', wall: '#F5EFE3', accentBlock: '#34D399' },
    architect: { deck: '#F5E1EC', wall: '#F3ECEF', accentBlock: '#14B8A6' },
    entrepreneur: { deck: '#F6E2D5', wall: '#EEF1F6', accentBlock: '#38BDF8' },
    lawyer: { deck: '#E5E7F8', wall: '#EFECE6', accentBlock: '#D97706' },
    ai_engineer: { deck: '#D8F1F6', wall: '#E4EEF5', accentBlock: '#06B6D4' },
    uiux: { deck: '#F9E2EE', wall: '#F5ECF2', accentBlock: '#EC4899' },
    finance: { deck: '#DCF4E4', wall: '#E9F2EC', accentBlock: '#16A34A' },
    marketing: { deck: '#FDE4E8', wall: '#F7ECEF', accentBlock: '#F43F5E' },
  };

  // Build either ONLY the selected Dream Career Diorama, or all 10 if onlyCareer is omitted
  const districtIdsToBuild: CareerId[] = onlyCareer
    ? [onlyCareer]
    : (Object.keys(DISTRICTS) as CareerId[]);

  districtIdsToBuild.forEach((id, distIdx) => {
    const d = DISTRICTS[id];
    const [cx, , cz] = d.center;
    const rotY = Math.atan2(-cx, -cz);
    const palette = DIORAMA_DECK_COLORS[id];

    const sector = new THREE.Group();
    sector.position.set(cx, 0, cz);
    sector.rotation.y = rotY;

    // Stepped Diorama Clay Platform Base + Vibrant Floor Pad (matching image_de3ec071.png)
    const deckBaseMat = new THREE.MeshStandardMaterial({ color: palette.wall, roughness: 0.55, metalness: 0.04 });
    const deckTopMat = new THREE.MeshStandardMaterial({ color: palette.deck, roughness: 0.52, metalness: 0.02 });
    const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.24, 15.2), deckBaseMat);
    baseSkirt.position.y = 0.12;
    baseSkirt.receiveShadow = true;
    const topDeck = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.08, 14.6), deckTopMat);
    topDeck.position.y = 0.24;
    topDeck.receiveShadow = true;
    sector.add(baseSkirt, topDeck);

    // Colorful Stepped Entrance Stairs (+Z front doorway)
    const stairColors = ['#2563EB', '#F97343', '#45D1BD'];
    stairColors.forEach((sc, sIdx) => {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.1, 0.48),
        new THREE.MeshStandardMaterial({ color: sc, roughness: 0.45 })
      );
      step.position.set(0, 0.05 + sIdx * 0.09, 8.15 - sIdx * 0.42);
      step.castShadow = true;
      step.receiveShadow = true;
      sector.add(step);
    });

    // Cozy L-Corner Isometric Cutaway Architectural Walls (-Z back & -X left; +X and +Z open for clear view!)
    const sectorWallMat = new THREE.MeshStandardMaterial({ color: palette.wall, roughness: 0.54, metalness: 0.04 });
    const timberTrimMat = new THREE.MeshStandardMaterial({ color: '#D49A6A', roughness: 0.52, metalness: 0.04 });
    const addSectorWall = (lx: number, lz: number, w: number, h: number, depth: number, isGlass = false) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth), isGlass ? glassMat : sectorWallMat);
      m.position.set(lx, h / 2 + 0.24, lz);
      if (!isGlass) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
      sector.add(m);
      addRotatedBoxCollider(colliders, cx, cz, rotY, lx, lz, w + 0.25, depth + 0.25);
    };

    // Full Back Wall (-Z) & Left Wall (-X) forming cozy L-corner cutaway
    addSectorWall(0, -7.1, 16.6, 4.2, 0.36, false);
    addSectorWall(-8.1, 0, 0.36, 4.2, 14.6, false);

    // Timber Baseboard & Top Cornice Beam along the L-corner walls (matching Screenshot 1 cutaway warmth)
    const backCap = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.2, 0.5), timberTrimMat);
    backCap.position.set(0, 4.46, -7.1);
    const leftCap = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 14.8), timberTrimMat);
    leftCap.position.set(-8.1, 4.46, 0);
    const backBase = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.18, 0.42), timberTrimMat);
    backBase.position.set(0, 0.35, -7.02);
    const leftBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 14.4), timberTrimMat);
    leftBase.position.set(-8.02, 0.35, 0);
    sector.add(backCap, leftCap, backBase, leftBase);

    // Subtle low glass safety curb on open +X / +Z edges (open view above knee height!)
    addSectorWall(8.1, 0, 0.18, 0.55, 14.4, true);
    addSectorWall(-5.4, 7.1, 5.4, 0.55, 0.2, true);
    addSectorWall(5.4, 7.1, 5.4, 0.55, 0.2, true);

    // Glowing Mullioned Daylight Window on Left Wall (-X, z = +3.2)
    const winGroup = new THREE.Group();
    winGroup.position.set(-7.88, 2.45, 3.2);
    winGroup.rotation.y = Math.PI / 2;
    const winFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.15, 0.14), timberTrimMat);
    const winGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 1.85),
      new THREE.MeshBasicMaterial({ color: '#FEF3C7' })
    );
    winGlass.position.z = 0.08;
    const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.9, 0.16), timberTrimMat);
    mullionV.position.z = 0.05;
    const mullionH = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.08, 0.16), timberTrimMat);
    mullionH.position.z = 0.05;
    const winSill = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.12, 0.44), timberTrimMat);
    winSill.position.set(0, -1.08, 0.16);
    const sillPlant = createPottedPlant(0.55);
    sillPlant.position.set(-0.65, -1.02, 0.22);
    swayingPlants.push((sillPlant.userData.plantCrown as THREE.Object3D) ?? sillPlant);
    winGroup.add(winFrame, winGlass, mullionV, mullionH, winSill, sillPlant);
    sector.add(winGroup);

    // Cozy Wooden Bookshelf & Storage Rack in Back-Left Corner (-6.9, -4.7)
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(-7.35, 0.28, -5.0);
    shelfGroup.rotation.y = Math.PI / 2;
    const shelfSideL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.5, 0.52), timberTrimMat);
    shelfSideL.position.set(-0.78, 1.25, 0);
    const shelfSideR = shelfSideL.clone();
    shelfSideR.position.x = 0.78;
    shelfGroup.add(shelfSideL, shelfSideR);
    [0.55, 1.25, 1.95, 2.48].forEach((sy) => {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.07, 0.54), timberTrimMat);
      plank.position.y = sy;
      plank.castShadow = true;
      shelfGroup.add(plank);
    });
    const bookPalette = ['#F97343', '#38BDF8', '#FACC15', '#34D399', '#A855F7'];
    for (let b = 0; b < 6; b++) {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.34 + (b % 3) * 0.05, 0.3),
        new THREE.MeshStandardMaterial({ color: bookPalette[b % bookPalette.length], roughness: 0.55 })
      );
      book.position.set(-0.48 + b * 0.16, 1.46, 0.02);
      shelfGroup.add(book);
    }
    const shelfPlant = createPottedPlant(0.65);
    shelfPlant.position.set(0.42, 2.52, 0);
    swayingPlants.push((shelfPlant.userData.plantCrown as THREE.Object3D) ?? shelfPlant);
    shelfGroup.add(shelfPlant);
    sector.add(shelfGroup);

    // Cozy Woven Rug under main interior zone
    const rugOuter = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.025, 6.2),
      new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.92 })
    );
    rugOuter.position.set(0.3, 0.295, -0.4);
    rugOuter.receiveShadow = true;
    const rugInner = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.03, 5.6),
      new THREE.MeshStandardMaterial({ color: palette.wall, roughness: 0.88 })
    );
    rugInner.position.set(0.3, 0.302, -0.4);
    rugInner.receiveShadow = true;
    sector.add(rugOuter, rugInner);

    // Warm Pendant Lights & Room Interior PointLight so mentor faces are brightly & warmly lit!
    [-2.4, 2.4].forEach((lx) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.65, 8), frameMat);
      cord.position.set(lx, 4.15, -1.8);
      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 0.26, 14),
        new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4, metalness: 0.5 })
      );
      shade.position.set(lx, 3.82, -1.8);
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 10),
        new THREE.MeshBasicMaterial({ color: '#FEF08A' })
      );
      bulb.position.set(lx, 3.7, -1.8);
      sector.add(cord, shade, bulb);
    });
    const roomFillLight = new THREE.PointLight('#FFF3DC', 2.8, 19, 1.4);
    roomFillLight.position.set(0.8, 3.4, 1.8);
    sector.add(roomFillLight);

    // Modular Colorful Toy/Clay Architectural Blocks in front corners (signature playful touch)
    const blockColors = [palette.deck, palette.accentBlock, '#3B82F6', '#A855F7', '#FACC15'];
    [
      [-7.2, 5.8, 0.85, 1.05, 0.85, 0],
      [-6.2, 6.0, 0.72, 0.68, 0.72, 1],
      [7.1, 5.8, 0.85, 1.05, 0.85, 2],
      [6.1, 6.1, 0.7, 0.7, 0.7, 3],
    ].forEach(([bx, bz, bw, bh, bd, cIdx]) => {
      const blk = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, bd),
        new THREE.MeshStandardMaterial({ color: blockColors[cIdx % blockColors.length], roughness: 0.42 })
      );
      blk.position.set(bx, 0.28 + bh / 2, bz);
      blk.castShadow = true;
      sector.add(blk);
    });

    // Overhead Entrance Signboard (mounted cleanly above the open -Z back wall top edge)
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 1.75),
      new THREE.MeshBasicMaterial({
        map: createDistrictSignTexture(d.companyName.toUpperCase(), d.nameEn, d.color, anisotropy),
      })
    );
    sign.position.set(0, 5.55, -6.95);
    sector.add(sign);

    // Diorama Wall Panels: Pit Sign (Left Back) + Burnout Meter & Kanban Wall (Right Back)
    const { pitSignTex, burnoutKanbanTex, growthChartTex } = createDioramaWallSet(id, d.color, anisotropy);

    const pitBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 3.1),
      new THREE.MeshBasicMaterial({ map: pitSignTex })
    );
    pitBoard.position.set(-4.8, 2.38, -6.86);
    sector.add(pitBoard);

    const burnoutBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 3.4),
      new THREE.MeshBasicMaterial({ map: burnoutKanbanTex })
    );
    burnoutBoard.position.set(2.8, 2.42, -6.86);
    sector.add(burnoutBoard);

    // Left Wall Career Schematic + Growth Chart on Back-Right Framing Stand
    const wb = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 2.4),
      new THREE.MeshBasicMaterial({
        map: createWhiteboardTexture(`${d.shortName.toUpperCase()} WORKFLOW`, d.color, id, anisotropy),
      })
    );
    wb.position.set(-7.86, 2.35, -1.2);
    wb.rotation.y = Math.PI / 2;
    sector.add(wb);

    const growthBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 2.0),
      new THREE.MeshBasicMaterial({ map: growthChartTex })
    );
    growthBoard.position.set(6.2, 2.25, -6.86);
    sector.add(growthBoard);

    // Colorful Credenza Cabinet + Potted Plants on Back & Side Walls
    const credenza = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.85, 0.65),
      new THREE.MeshStandardMaterial({ color: palette.accentBlock, roughness: 0.45 })
    );
    credenza.position.set(2.8, 0.7, -6.45);
    credenza.castShadow = true;
    const mugOnCred = createCoffeeMug('#FACC15');
    mugOnCred.position.set(2.2, 1.13, -6.45);
    const plantBack = createPottedPlant(1.65);
    plantBack.position.set(-1.3, 0.28, -6.2);
    const plantFront = createPottedPlant(1.75);
    plantFront.position.set(6.8, 0.28, 4.6);
    swayingPlants.push(
      (plantBack.userData.plantCrown as THREE.Object3D) ?? plantBack,
      (plantFront.userData.plantCrown as THREE.Object3D) ?? plantFront
    );
    sector.add(credenza, mugOnCred, plantBack, plantFront);

    // Glowing cyan/white data trace connecting workstations on the floor
    const floorTraceA = new THREE.Mesh(
      new THREE.PlaneGeometry(5.4, 0.14),
      new THREE.MeshBasicMaterial({ color: '#A5F3FC', transparent: true, opacity: 0.75 })
    );
    floorTraceA.rotation.x = -Math.PI / 2;
    floorTraceA.position.set(0, 0.315, -2.5);
    const traceNode = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.08, 0.45),
      new THREE.MeshStandardMaterial({ color: '#A5F3FC', emissive: '#38BDF8', emissiveIntensity: 0.55 })
    );
    traceNode.position.set(0, 0.33, -2.5);
    pulseNodes.push(traceNode);
    sector.add(floorTraceA, traceNode);

    // Helper to place interactive clay diorama desk + chair + optional active/burnout teammate
    const addDeskStation = (
      lx: number,
      lz: number,
      lRotY: number,
      label: string,
      texA: THREE.Texture,
      texB: THREE.Texture,
      hasMon = true,
      teammateMode: 'none' | 'work_computer' | 'burnout' = 'none'
    ) => {
      const desk = createWorkstationDesk(texA, texB, d.color, teammateMode === 'burnout');
      desk.position.set(lx, 0.24, lz);
      desk.rotation.y = lRotY;
      sector.add(desk);
      addRotatedBoxCollider(colliders, cx, cz, rotY, lx, lz, 1.9, 1.0);

      const cOffX = Math.sin(lRotY) * 0.76;
      const cOffZ = Math.cos(lRotY) * 0.76;
      const chair = createErgonomicChair('#273558', d.color);
      chair.position.set(lx + cOffX, 0.24, lz + cOffZ);
      chair.rotation.y = lRotY + Math.PI;
      sector.add(chair);

      if (teammateMode !== 'none') {
        const tmpl = coworkerTemplates[(distIdx + coworkerRigs.length + burnoutRigs.length) % coworkerTemplates.length];
        const cw = createHumanAvatar({
          gender: tmpl.gender,
          outfitColor: tmpl.outfit,
          accentColor: d.color,
          skinTone: tmpl.skin,
          hairColor: tmpl.hair,
          hairStyle: tmpl.style,
          contactShadowTexture,
        });
        cw.root.position.set(lx + cOffX, 0.26, lz + cOffZ);
        cw.root.rotation.y = lRotY + Math.PI;
        sector.add(cw.root);
        if (teammateMode === 'burnout') burnoutRigs.push(cw);
        else coworkerRigs.push(cw);
      } else {
        const [wx, wz] = localToWorld(cx, cz, rotY, lx + cOffX, lz + cOffZ);
        chairs.push({
          id: `${id}-chair-${chairs.length}`,
          label,
          districtId: id,
          position: [wx, 0.24, wz],
          rotationY: rotY + lRotY + Math.PI,
          hasMonitor: hasMon,
        });
        // Floating objective diamond + orbiting halo above interactive desk so user knows they can click & play here
        const deskBeacon = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.18, 0),
          new THREE.MeshStandardMaterial({
            color: '#0EA5E9',
            emissive: '#38BDF8',
            emissiveIntensity: 0.75,
            roughness: 0.2,
          })
        );
        deskBeacon.position.set(0, 1.82, 0);
        deskBeacon.userData.baseY = 1.82;
        const deskHalo = new THREE.Mesh(
          new THREE.TorusGeometry(0.3, 0.018, 8, 28),
          new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.75 })
        );
        deskHalo.position.set(0, 1.82, 0);
        deskHalo.rotation.x = Math.PI / 2.6;
        deskHalo.userData.baseY = 1.82;
        desk.add(deskBeacon, deskHalo);
        questBeacons.push(deskBeacon);
        beaconHalos.push(deskHalo);

        desk.userData.interactType = 'desk';
        desk.userData.interactCareerId = id;
        desk.userData.interactLabel = label;
        interactiveDesks.push({ careerId: id, label, meshGroup: desk });
      }
    };

    // Helper to create a signature levitating career centerpiece inside any room
    const createHologramOrbiter = (
      lx: number,
      by: number,
      lz: number,
      primaryColor: string,
      secondaryColor: string,
      style: 'orbit' | 'prism' = 'orbit',
      speed = 1.0
    ) => {
      const grp = new THREE.Group();
      grp.position.set(lx, by, lz);
      const coreGeo =
        style === 'prism' ? new THREE.OctahedronGeometry(0.34, 0) : new THREE.IcosahedronGeometry(0.28, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: primaryColor,
        emissive: primaryColor,
        emissiveIntensity: 0.55,
        roughness: 0.18,
        metalness: 0.35,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      const ringA = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.025, 10, 36),
        new THREE.MeshBasicMaterial({ color: primaryColor, transparent: true, opacity: 0.8 })
      );
      ringA.rotation.x = Math.PI / 2.7;
      const ringB = new THREE.Mesh(
        new THREE.TorusGeometry(0.84, 0.02, 10, 36),
        new THREE.MeshBasicMaterial({ color: secondaryColor, transparent: true, opacity: 0.65 })
      );
      ringB.rotation.y = Math.PI / 3;
      for (let n = 0; n < 3; n++) {
        const a = (n / 3) * Math.PI * 2;
        const sat = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.14, 0.14),
          new THREE.MeshStandardMaterial({
            color: secondaryColor,
            emissive: secondaryColor,
            emissiveIntensity: 0.5,
            roughness: 0.25,
          })
        );
        sat.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62);
        ringA.add(sat);
      }
      grp.add(core, ringA, ringB);
      sector.add(grp);
      floatingOrbiters.push({ group: grp, ringA, ringB, baseY: by, speed, style });
    };

    // Career-specific realistic interior furniture & props + active & crunch teammates!
    if (id === 'software') {
      addDeskStation(-3.6, -2.5, 0, 'Backend API Workstation', codeTex, codeTex, true, 'none');
      addDeskStation(3.6, -2.5, 0, 'On-Call Crunch Desk', codeTex, sqlTex, true, 'burnout');
      addDeskStation(-3.8, 2.2, 0.22, 'Frontend UI Studio Desk', codeTex, sqlTex, true, 'work_computer');
      const mTable = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.08, 1.3),
        new THREE.MeshStandardMaterial({ color: '#D49A6A', roughness: 0.45 })
      );
      mTable.position.set(1.9, 0.99, 2.4);
      sector.add(mTable);
      createHologramOrbiter(1.9, 1.95, 2.4, '#00F5D4', '#38BDF8', 'orbit', 1.15);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 1.9, 2.4, 2.6, 1.4);
    } else if (id === 'datascience') {
      addDeskStation(-3.4, -3.0, 0, 'Python & ML Lab Desk', codeTex, sqlTex, true, 'none');
      addDeskStation(3.5, -3.0, 0, 'Leakage Audit Crunch Desk', sqlTex, codeTex, true, 'burnout');
      for (let i = 0; i < 3; i++) {
        const rack = new THREE.Mesh(
          new THREE.BoxGeometry(0.85, 2.3, 1.0),
          new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.55, roughness: 0.38 })
        );
        rack.position.set(-6.4, 1.38, -3.5 + i * 1.4);
        sector.add(rack);
        addRotatedBoxCollider(colliders, cx, cz, rotY, -6.4, -3.5 + i * 1.4, 0.95, 1.1);
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.04), new THREE.MeshBasicMaterial({ color: '#38BDF8' }));
        led.position.set(-5.95, 1.7, -3.5 + i * 1.4);
        sector.add(led);
        serverLeds.push(led);
      }
      // Animated 3D Analytics Bar Chart Pedestal
      const chartPed = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.32, 1.3),
        new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4 })
      );
      chartPed.position.set(3.4, 0.4, 2.1);
      sector.add(chartPed);
      const barsGroup = new THREE.Group();
      barsGroup.position.set(3.4, 0.58, 2.1);
      const barColors = ['#38BDF8', '#8B5CF6', '#06B6D4', '#F59E0B', '#10B981'];
      const barMeshes: THREE.Object3D[] = [];
      for (let b = 0; b < 5; b++) {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 1.0, 0.28),
          new THREE.MeshStandardMaterial({
            color: barColors[b],
            emissive: barColors[b],
            emissiveIntensity: 0.35,
            roughness: 0.3,
          })
        );
        bar.position.set(-0.78 + b * 0.39, 0.5, 0);
        barsGroup.add(bar);
        barMeshes.push(bar);
      }
      sector.add(barsGroup);
      floatingOrbiters.push({ group: barsGroup, children: barMeshes, baseY: 0.58, speed: 1.6, style: 'bars' });
      addRotatedBoxCollider(colliders, cx, cz, rotY, 3.4, 2.1, 2.4, 1.4);
    } else if (id === 'doctor') {
      addDeskStation(-4.5, -3.0, 0, 'Consultation & EHR Desk', ecgTex, ecgTex, true, 'none');
      // Diagnostic Scanner Ring
      const sBase = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.48, 2.8), new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.35 }));
      sBase.position.set(4.5, 0.48, -3.5);
      scannerRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.22, 14, 36), new THREE.MeshStandardMaterial({ color: '#10B981', emissive: '#059669', emissiveIntensity: 0.35 }));
      scannerRing.position.set(4.5, 1.74, -3.5);
      sector.add(sBase, scannerRing);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 4.5, -3.5, 2.4, 3.0);

      // DNA helix + orbiting bio-ring
      dnaGroup = new THREE.Group();
      dnaGroup.position.set(4.8, 1.94, 2.6);
      const mA = new THREE.MeshStandardMaterial({ color: '#10B981', emissive: '#10B981', emissiveIntensity: 0.45 });
      const mB = new THREE.MeshStandardMaterial({ color: '#38BDF8', emissive: '#38BDF8', emissiveIntensity: 0.45 });
      for (let i = 0; i < 8; i++) {
        const y = (i - 3.5) * 0.26;
        const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), mA);
        s1.position.set(Math.cos(i * 0.6) * 0.45, y, Math.sin(i * 0.6) * 0.45);
        const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), mB);
        s2.position.set(-Math.cos(i * 0.6) * 0.45, y, -Math.sin(i * 0.6) * 0.45);
        dnaGroup.add(s1, s2);
      }
      sector.add(dnaGroup);

      // Operation Theatre Surgical Table + Draped Patient + Overhead Surgical Lamp
      const otTable = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.78, 2.2), new THREE.MeshStandardMaterial({ color: '#94A3B8', metalness: 0.4, roughness: 0.35 }));
      otTable.position.set(0.2, 0.63, -1.6);
      const otDrape = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 1.85), new THREE.MeshStandardMaterial({ color: '#059669', roughness: 0.6 }));
      otDrape.position.set(0.2, 1.12, -1.6);
      const otHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshStandardMaterial({ color: '#D69E7A', roughness: 0.55 }));
      otHead.position.set(0.2, 1.22, -2.35);
      const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.5, 10), frameMat);
      lampPost.position.set(-0.6, 1.49, -1.8);
      const lampHead = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.14, 18), new THREE.MeshBasicMaterial({ color: '#A7F3D0' }));
      lampHead.position.set(0.2, 2.62, -1.6);
      pulseNodes.push(lampHead);
      sector.add(otTable, otDrape, otHead, lampPost, lampHead);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 0.2, -1.6, 1.4, 2.4);
    } else if (id === 'civil') {
      addDeskStation(-4.2, -3.5, 0, 'Structural CAD & BOQ Desk', cadTex, marketTex, true, 'none');
      // Steel I-beam construction bay + hovering structural stress prism
      const beamMat = new THREE.MeshStandardMaterial({ color: '#B45309', roughness: 0.45, metalness: 0.65 });
      const col1 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.2, 0.35), beamMat);
      col1.position.set(3.2, 1.84, -3.2);
      const col2 = col1.clone();
      col2.position.set(6.4, 1.84, -3.2);
      const girder = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.34, 0.38), beamMat);
      girder.position.set(4.8, 3.34, -3.2);
      const concreteBlock = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.75, 1.2), new THREE.MeshStandardMaterial({ color: '#64748B', roughness: 0.78 }));
      concreteBlock.position.set(4.8, 0.615, 1.8);
      sector.add(col1, col2, girder, concreteBlock);
      createHologramOrbiter(4.8, 2.05, -3.2, '#38BDF8', '#F59E0B', 'prism', 0.9);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 4.8, -3.2, 3.8, 0.6);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 4.8, 1.8, 1.8, 1.4);
    } else if (id === 'mechanical') {
      addDeskStation(-4.2, -3.5, 0, 'CAD & FEA Simulation Desk', cadTex, codeTex, true, 'none');
      // Articulated robotic arm + CNC pedestal + spinning gyro ring
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.5, 16), frameMat);
      ped.position.set(4.5, 0.49, -3.0);
      const base = new THREE.Group();
      base.position.set(4.5, 0.74, -3.0);
      const seg1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.25, 0.26), new THREE.MeshStandardMaterial({ color: '#9333EA', roughness: 0.4, metalness: 0.45 }));
      seg1.position.y = 0.62;
      base.add(seg1);
      const elbow = new THREE.Group();
      elbow.position.y = 1.25;
      const seg2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.0, 0.2), frameMat);
      seg2.position.y = 0.5;
      const wristSpark = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), new THREE.MeshBasicMaterial({ color: '#14B8A6' }));
      wristSpark.position.y = 1.02;
      elbow.add(seg2, wristSpark);
      pulseNodes.push(wristSpark);
      base.add(elbow);
      sector.add(ped, base);
      roboticArms.push({ base, elbow });
      createHologramOrbiter(3.9, 1.95, 2.2, '#14B8A6', '#A855F7', 'orbit', 1.2);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 4.5, -3.0, 1.7, 1.7);
    } else if (id === 'cybersecurity') {
      addDeskStation(-3.6, -2.5, 0, 'SOC Triage Console', socTex, socTex, true, 'none');
      addDeskStation(3.6, -2.5, 0, 'Incident Fatigue Desk', socTex, codeTex, true, 'burnout');
      // Threat wall rack + live status LEDs
      const vault = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 1.1), new THREE.MeshStandardMaterial({ color: '#1F1218', metalness: 0.6, roughness: 0.4 }));
      vault.position.set(-6.4, 1.35, -3.5);
      sector.add(vault);
      for (let i = 0; i < 3; i++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.42), new THREE.MeshBasicMaterial({ color: '#F43F5E' }));
        led.position.set(-5.68, 0.9 + i * 0.45, -3.5);
        sector.add(led);
        serverLeds.push(led);
      }
      createHologramOrbiter(3.8, 1.9, 2.0, '#F43F5E', '#F59E0B', 'orbit', 1.35);
      addRotatedBoxCollider(colliders, cx, cz, rotY, -6.4, -3.5, 1.5, 1.2);
    } else if (id === 'teacher') {
      // Teacher Podium + Staff Desk + Floating Knowledge Prism
      addDeskStation(-4.5, -4.0, 0, 'Faculty Prep Desk', sqlTex, codeTex, true, 'none');
      const podium = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.05, 0.65), new THREE.MeshStandardMaterial({ color: '#D49A6A', roughness: 0.5 }));
      podium.position.set(0.4, 0.76, -3.9);
      sector.add(podium);
      createHologramOrbiter(0.4, 2.45, -3.9, '#34D399', '#FACC15', 'prism', 0.95);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 0.4, -3.9, 1.1, 0.8);

      // Rows of student desks + seated students facing the board
      const woodMat = new THREE.MeshStandardMaterial({ color: '#D49A6A', roughness: 0.6 });
      const studentShirts = ['#38BDF8', '#10B981', '#F472B6', '#A855F7'];
      let stIdx = 0;
      [-2.2, 2.2].forEach((sx) => {
        [0.6, 3.2].forEach((sz, rIdx) => {
          const sDesk = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 0.65), woodMat);
          sDesk.position.set(sx, 0.96, sz);
          const leg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 0.45), frameMat);
          leg.position.set(sx, 0.59, sz);
          sector.add(sDesk, leg);
          addRotatedBoxCollider(colliders, cx, cz, rotY, sx, sz, 1.5, 0.75);

          const stChair = createErgonomicChair('#3F2E21', '#FBBF24');
          stChair.position.set(sx, 0.24, sz + 0.65);
          stChair.rotation.y = Math.PI;
          sector.add(stChair);

          const stTorso = new THREE.Mesh(
            new THREE.BoxGeometry(0.38, 0.44, 0.24),
            new THREE.MeshStandardMaterial({ color: studentShirts[stIdx % studentShirts.length], roughness: 0.55 })
          );
          stTorso.position.set(sx, 1.02, sz + 0.56);
          const stHead = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 12, 12),
            new THREE.MeshStandardMaterial({ color: rIdx % 2 === 0 ? '#D69E7A' : '#C6865E', roughness: 0.55 })
          );
          stHead.position.set(sx, 1.36, sz + 0.56);
          sector.add(stTorso, stHead);
          stIdx += 1;
        });
      });
    } else if (id === 'architect') {
      addDeskStation(-4.2, -3.5, 0, '3D BIM & CAD Studio Desk', cadTex, cadTex, true, 'none');
      addDeskStation(-4.2, 1.8, 0.2, 'Late-Night Crit Crunch Desk', cadTex, marketTex, true, 'burnout');
      const ped = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.85, 2.4), new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4 }));
      ped.position.set(3.8, 0.66, -2.5);
      const modelGroup = new THREE.Group();
      modelGroup.position.set(3.8, 1.1, -2.5);
      const tower1 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.35, 0.7), new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.25 }));
      tower1.position.set(-0.3, 0.68, 0);
      const tower2 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, 0.8), new THREE.MeshStandardMaterial({ color: '#EC4899', roughness: 0.3, transparent: true, opacity: 0.85 }));
      tower2.position.set(0.35, 0.45, 0.2);
      const holoArchRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.12, 0.025, 10, 36),
        new THREE.MeshBasicMaterial({ color: '#14B8A6', transparent: true, opacity: 0.75 })
      );
      holoArchRing.rotation.x = Math.PI / 2;
      holoArchRing.position.y = 0.85;
      modelGroup.add(tower1, tower2, holoArchRing);
      sector.add(ped, modelGroup);
      floatingOrbiters.push({ group: modelGroup, ringA: holoArchRing, baseY: 1.1, speed: 0.45, style: 'orbit' });
      addRotatedBoxCollider(colliders, cx, cz, rotY, 3.8, -2.5, 2.5, 2.5);
    } else if (id === 'entrepreneur') {
      addDeskStation(-3.8, -3.2, 0, 'Founder Ops & Runway Desk', marketTex, sqlTex, true, 'none');
      addDeskStation(-3.8, 1.8, 0.15, 'Marketing Strategy Desk', marketTex, codeTex, true, 'burnout');
      const pitchPad = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.6, 0.28, 28), new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.38 }));
      pitchPad.position.set(3.8, 0.38, -2.2);
      tickerRibbon = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.1, 10, 40), new THREE.MeshBasicMaterial({ color: '#FB923C' }));
      tickerRibbon.position.set(3.8, 2.6, -2.2);
      tickerRibbon.rotation.x = Math.PI / 2.2;
      sector.add(pitchPad, tickerRibbon);
      createHologramOrbiter(3.8, 2.2, -2.2, '#FB923C', '#38BDF8', 'orbit', 1.25);
    } else if (id === 'ai_engineer') {
      addDeskStation(-4.0, -3.2, 0, 'LLM Eval & RAG Pipeline Desk', codeTex, sqlTex, true, 'none');
      addDeskStation(-4.0, 2.0, 0.25, 'Latency & Safety Guardrail Desk', codeTex, marketTex, true, 'burnout');
      // GPU Neural Cluster Rack + Floating Neural Core
      const rack = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 2.5, 1.1),
        new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.35, metalness: 0.55 })
      );
      rack.position.set(4.5, 1.49, -3.4);
      sector.add(rack);
      for (let i = 0; i < 4; i++) {
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.9, 0.1, 0.06),
          new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#06B6D4' : '#38BDF8' })
        );
        led.position.set(4.5, 0.9 + i * 0.44, -2.83);
        sector.add(led);
        serverLeds.push(led);
      }
      createHologramOrbiter(3.8, 2.05, 1.9, '#06B6D4', '#A855F7', 'orbit', 1.3);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 4.5, -3.4, 1.8, 1.2);
    } else if (id === 'uiux') {
      addDeskStation(-4.0, -3.2, 0, 'Mobile Prototype & Usability Desk', cadTex, marketTex, true, 'none');
      // Design Swatch & Prototype Display Pedestal + Floating Color Wheel Holo
      const swatchStand = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 1.5, 0.45),
        new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.4 })
      );
      swatchStand.position.set(4.1, 1.0, -3.2);
      sector.add(swatchStand);
      ['#F472B6', '#38BDF8', '#10B981', '#F59E0B'].forEach((c, idx) => {
        const chip = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.65, 0.12),
          new THREE.MeshStandardMaterial({ color: c, roughness: 0.3 })
        );
        chip.position.set(3.25 + idx * 0.56, 1.15, -2.92);
        sector.add(chip);
      });
      createHologramOrbiter(4.1, 2.65, -3.2, '#EC4899', '#38BDF8', 'orbit', 1.05);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 4.1, -3.2, 2.9, 0.6);
    } else if (id === 'finance') {
      addDeskStation(-4.0, -3.2, 0, 'Corporate Audit & Liquidity Desk', marketTex, sqlTex, true, 'none');
      addDeskStation(3.8, -2.6, 0, 'Treasury & Rate Risk Terminal', marketTex, codeTex, true, 'burnout');
      // Animated Treasury & Liquidity Growth Pillars
      const vaultPed = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.34, 1.3),
        new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.38 })
      );
      vaultPed.position.set(3.8, 0.41, 2.1);
      sector.add(vaultPed);
      const finGroup = new THREE.Group();
      finGroup.position.set(3.8, 0.58, 2.1);
      const finCols = ['#16A34A', '#22C55E', '#FACC15', '#10B981', '#38BDF8'];
      const finBars: THREE.Object3D[] = [];
      for (let b = 0; b < 5; b++) {
        const colBar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.16, 1.0, 12),
          new THREE.MeshStandardMaterial({
            color: finCols[b],
            emissive: finCols[b],
            emissiveIntensity: 0.35,
            roughness: 0.25,
          })
        );
        colBar.position.set(-0.78 + b * 0.39, 0.5, 0);
        finGroup.add(colBar);
        finBars.push(colBar);
      }
      sector.add(finGroup);
      floatingOrbiters.push({ group: finGroup, children: finBars, baseY: 0.58, speed: 1.45, style: 'bars' });
      addRotatedBoxCollider(colliders, cx, cz, rotY, 3.8, 2.1, 2.4, 1.4);
    } else if (id === 'marketing') {
      addDeskStation(-4.0, -3.2, 0, 'Campaign Attribution & Funnel Desk', marketTex, sqlTex, true, 'none');
      // Creative Studio Softbox Light Stand + Orbiting Growth Funnel Holo
      const tripod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.35, 1.65, 10),
        new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.5, roughness: 0.4 })
      );
      tripod.position.set(4.5, 1.06, -3.0);
      const lightHead = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.65, 0.25),
        new THREE.MeshStandardMaterial({ color: '#FFF1F2', emissive: '#FB7185', emissiveIntensity: 0.35 })
      );
      lightHead.position.set(4.5, 1.98, -3.0);
      lightHead.rotation.y = -0.5;
      pulseNodes.push(lightHead);
      sector.add(tripod, lightHead);
      createHologramOrbiter(3.8, 1.95, 2.1, '#F43F5E', '#FACC15', 'orbit', 1.25);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 4.5, -3.0, 0.9, 0.9);
    } else {
      addDeskStation(-4.5, -3.5, 0, 'Legal Research & Case Desk', codeTex, marketTex, true, 'none');
      const oakMat = new THREE.MeshStandardMaterial({ color: '#8B5A34', roughness: 0.5 });
      const judgeBench = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.15, 1.0), oakMat);
      judgeBench.position.set(3.5, 0.81, -4.5);
      const judgeRobe = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.6, 0.35), new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.65 }));
      judgeRobe.position.set(3.5, 1.49, -4.75);
      const judgeHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshStandardMaterial({ color: '#C6865E', roughness: 0.55 }));
      judgeHead.position.set(3.5, 1.92, -4.75);
      const counselTable = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 1.2), oakMat);
      counselTable.position.set(3.5, 0.99, -1.5);
      const cPed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.72, 0.5), oakMat);
      cPed.position.set(3.5, 0.6, -1.5);
      sector.add(judgeBench, judgeRobe, judgeHead, counselTable, cPed);

      // Gently rocking Golden Scales of Justice on Counsel Table
      const brassMat = new THREE.MeshStandardMaterial({ color: '#F59E0B', emissive: '#D97706', emissiveIntensity: 0.25, metalness: 0.8, roughness: 0.25 });
      const scaleStand = new THREE.Group();
      scaleStand.position.set(3.5, 1.05, -1.5);
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.09, 0.65, 12), brassMat);
      pillar.position.y = 0.32;
      const beam = new THREE.Group();
      beam.position.y = 0.64;
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.035, 0.035), brassMat);
      const panL = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.08, 0.05, 12), brassMat);
      panL.position.set(-0.34, -0.22, 0);
      const panR = panL.clone();
      panR.position.x = 0.34;
      beam.add(crossbar, panL, panR);
      scaleStand.add(pillar, beam);
      sector.add(scaleStand);
      floatingOrbiters.push({ group: beam, baseY: 0.64, speed: 1.15, style: 'scale' });

      addRotatedBoxCollider(colliders, cx, cz, rotY, 3.5, -4.5, 3.9, 1.1);
      addRotatedBoxCollider(colliders, cx, cz, rotY, 3.5, -1.5, 3.3, 1.3);
    }

    // Spawn 2 Named Interactive Room Colleagues (walk up [E] to speak face-to-face & ask task hints!)
    getColleaguesForCareer(id).forEach((col) => {
      const colRig = createHumanAvatar({
        gender: col.gender,
        outfitColor: col.outfitColor,
        accentColor: '#38BDF8',
        skinTone: col.skinTone,
        hairColor: col.hairColor,
        hairStyle: col.hairStyle,
        hasGlasses: col.hasGlasses,
        contactShadowTexture,
      });
      const [wx, wz] = localToWorld(cx, cz, rotY, col.localPos[0], col.localPos[1]);
      const worldRotY = rotY + col.localRotY;
      colRig.root.position.set(wx, 0.24, wz);
      colRig.root.rotation.y = worldRotY;

      const cRing = new THREE.Mesh(
        new THREE.RingGeometry(0.68, 0.82, 28),
        new THREE.MeshBasicMaterial({
          color: '#38BDF8',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.3,
        })
      );
      cRing.rotation.x = -Math.PI / 2;
      cRing.position.y = 0.04;
      colRig.root.add(cRing);
      colRig.ringMesh = cRing;

      // Floating game-like speech crystal + orbiting halo above colleague
      const colBeacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshStandardMaterial({
          color: '#38BDF8',
          emissive: '#0284C7',
          emissiveIntensity: 0.8,
          roughness: 0.2,
        })
      );
      colBeacon.position.y = 2.08;
      colBeacon.userData.baseY = 2.08;
      const colHalo = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.015, 8, 24),
        new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.72 })
      );
      colHalo.position.y = 2.08;
      colHalo.rotation.x = Math.PI / 2.5;
      colHalo.userData.baseY = 2.08;
      colRig.root.add(colBeacon, colHalo);
      questBeacons.push(colBeacon);
      beaconHalos.push(colHalo);

      colRig.root.userData.interactType = 'colleague';
      colRig.root.userData.interactId = col.id;

      scene.add(colRig.root);
      colleagueNpcs.push({
        profile: col,
        rig: colRig,
        worldPos: [wx, 0.24, wz],
        worldRotY,
      });
    });

    // Collect ambient sunlit floating magic motes inside each built room
    const motesPerRoom = onlyCareer ? 38 : 6;
    for (let m = 0; m < motesPerRoom; m++) {
      const lx = (Math.random() - 0.5) * 13.0;
      const lz = (Math.random() - 0.5) * 11.0;
      const [wx, wz] = localToWorld(cx, cz, rotY, lx, lz);
      particleSeeds.push({
        baseX: wx,
        baseY: 0.7 + Math.random() * 2.8,
        baseZ: wz,
        speed: 0.35 + Math.random() * 0.55,
        radius: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        scale: 0.7 + Math.random() * 0.8,
      });
    }

    scene.add(sector);
  });

  let particleSystem: WorldAnimationHandles['particleSystem'] = null;
  if (particleSeeds.length > 0) {
    const moteMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.036, 6, 6),
      new THREE.MeshBasicMaterial({ color: '#FEF08A', transparent: true, opacity: 0.72 }),
      particleSeeds.length
    );
    moteMesh.frustumCulled = false;
    scene.add(moteMesh);
    particleSystem = { mesh: moteMesh, seeds: particleSeeds };
  }

  return {
    compassGroup,
    goalBeacon,
    serverLeds,
    dnaGroup,
    scannerRing,
    roboticArms,
    tickerRibbon,
    coworkerRigs,
    burnoutRigs,
    colleagueNpcs,
    questBeacons,
    beaconHalos,
    swayingPlants,
    floatingOrbiters,
    pulseNodes,
    particleSystem,
    interactiveDesks,
  };
}

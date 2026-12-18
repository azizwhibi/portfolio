"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type ForwardedRef,
} from "react";
import type {
  BufferGeometry,
  Group,
  Material,
  Mesh,
  MeshStandardMaterialParameters,
  Object3D,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";

export type AvatarStatus = "loading" | "ready" | "static" | "fallback";

export interface Avatar3DHandle {
  greet: () => void;
}

interface Avatar3DProps {
  onStatusChange?: (status: AvatarStatus) => void;
}

type Vec3 = [number, number, number];

const FOV = 30;
const FRAME_HALF_HEIGHT = 1.16;
const FRAME_HALF_WIDTH = 0.92;

const Avatar3D = forwardRef(function Avatar3D(
  { onStatusChange }: Avatar3DProps,
  ref: ForwardedRef<Avatar3DHandle>
) {
  const mountRef = useRef<HTMLDivElement>(null);
  const greetRef = useRef<(() => void) | null>(null);
  const statusRef = useRef(onStatusChange);
  statusRef.current = onStatusChange;

  useImperativeHandle(
    ref,
    () => ({
      greet: () => {
        greetRef.current?.();
      },
    }),
    []
  );

  useEffect(() => {
    let cancelled = false;
    let teardown: (() => void) | null = null;

    const report = (status: AvatarStatus) => {
      if (!cancelled) statusRef.current?.(status);
    };

    const init = async () => {
      const mount = mountRef.current;
      if (!mount) return;

      // Probe WebGL availability before loading three.
      if (typeof window.WebGLRenderingContext === "undefined") {
        report("fallback");
        return;
      }
      let probe: WebGLRenderingContext | WebGL2RenderingContext | null = null;
      try {
        const testCanvas = document.createElement("canvas");
        probe = (testCanvas.getContext("webgl2") ||
          testCanvas.getContext("webgl")) as
          | WebGLRenderingContext
          | WebGL2RenderingContext
          | null;
      } catch {
        probe = null;
      }
      if (!probe) {
        report("fallback");
        return;
      }
      try {
        probe.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        /* probe release is best-effort */
      }

      let THREE: typeof import("three");
      try {
        THREE = await import("three");
      } catch {
        report("fallback");
        return;
      }
      if (cancelled) return;

      let renderer: WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        report("fallback");
        return;
      }

      // ---------------------------------------------------------------------
      // Scene
      // ---------------------------------------------------------------------
      const scene: Scene = new THREE.Scene();
      const camera: PerspectiveCamera = new THREE.PerspectiveCamera(FOV, 0.8, 0.1, 30);
      camera.position.set(0, 0, 5);
      camera.lookAt(0, 0, 0);

      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;

      const canvas = renderer.domElement;
      canvas.className = "avatar-canvas";
      canvas.setAttribute("aria-hidden", "true");
      canvas.dataset.avatarCanvas = "true";
      mount.appendChild(canvas);

      // Soft studio rig
      scene.add(new THREE.HemisphereLight(0xfff4e8, 0x4d4239, 1.05));

      const keyLight = new THREE.DirectionalLight(0xfff0dd, 2.5);
      keyLight.position.set(2.2, 3.4, 3.8);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.radius = 6;
      keyLight.shadow.bias = -0.0006;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.2;
      keyLight.shadow.camera.right = 2.2;
      keyLight.shadow.camera.top = 2.6;
      keyLight.shadow.camera.bottom = -2.4;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xdfe9ff, 1.55);
      rimLight.position.set(-2.6, 2.3, -2.4);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xffd8bc, 0.55);
      fillLight.position.set(-3.2, 0.2, 2.4);
      scene.add(fillLight);

      const bounceLight = new THREE.DirectionalLight(0xffffff, 0.2);
      bounceLight.position.set(0.4, -2.2, 2.6);
      scene.add(bounceLight);

      // ---------------------------------------------------------------------
      // Geometry & materials
      // ---------------------------------------------------------------------
      const geometries: BufferGeometry[] = [];
      const materials: Material[] = [];

      const makeMat = (
        color: number,
        roughness = 0.7,
        extra: Partial<MeshStandardMaterialParameters> = {}
      ): Material => {
        const material = new THREE.MeshStandardMaterial({
          color,
          roughness,
          metalness: 0,
          ...extra,
        });
        materials.push(material);
        return material;
      };

      const addMesh = (
        parent: Object3D,
        geometry: BufferGeometry,
        material: Material,
        pos: Vec3 = [0, 0, 0],
        scale?: Vec3,
        rot?: Vec3
      ): Mesh => {
        geometries.push(geometry);
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(pos[0], pos[1], pos[2]);
        if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
        if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
      };

      const skin = makeMat(0xc78a60, 0.62);
      const skinWarm = makeMat(0xd1966b, 0.58);
      const skinShade = makeMat(0xa96f4b, 0.66);
      const hairMat = makeMat(0x241a13, 0.95);
      const fadeMat = makeMat(0x4a3527, 0.92);
      const browMat = makeMat(0x17110d, 0.72);
      const beardMat = makeMat(0x201712, 0.8);
      const eyeWhiteMat = makeMat(0xf5efe5, 0.4);
      const irisMat = makeMat(0x5c3b20, 0.34);
      const pupilMat = makeMat(0x120c08, 0.26);
      const lashMat = makeMat(0x1a120d, 0.62);
      const lipUpperMat = makeMat(0xa25f56, 0.6);
      const lipLowerMat = makeMat(0xb96f63, 0.52);
      const mouthLineMat = makeMat(0x643a33, 0.66);
      const shirtMat = makeMat(0xf2efe8, 0.84);
      const blazerMat = makeMat(0x22222b, 0.88);
      const lapelMat = makeMat(0x2d2d38, 0.52);

      const root: Group = new THREE.Group();
      scene.add(root);

      // ---------------------------------------------------------------------
      // Torso — blazer, white shirt, collar, lapels
      // ---------------------------------------------------------------------
      const torso: Group = new THREE.Group();
      root.add(torso);

      // Blazer body (rounded shoulders, cropped by the stage bottom).
      addMesh(
        torso,
        new THREE.CapsuleGeometry(0.5, 0.72, 14, 44),
        blazerMat,
        [0, -0.86, 0],
        [1.55, 1, 0.62]
      );

      // White shirt V at the chest.
      const shirtShape = new THREE.Shape();
      shirtShape.moveTo(-0.27, 0.03);
      shirtShape.lineTo(0.27, 0.03);
      shirtShape.lineTo(0.045, -0.6);
      shirtShape.lineTo(-0.045, -0.6);
      shirtShape.closePath();
      addMesh(
        torso,
        new THREE.ExtrudeGeometry(shirtShape, {
          depth: 0.035,
          bevelEnabled: true,
          bevelSegments: 3,
          bevelSize: 0.014,
          bevelThickness: 0.014,
          curveSegments: 10,
        }),
        shirtMat,
        [0, 0, 0.272]
      );

      // Narrow notched lapels framing the V.
      const lapelShape = (side: -1 | 1) => {
        const shape = new THREE.Shape();
        const x = (value: number) => value * side;
        shape.moveTo(x(0.13), 0.02);
        shape.lineTo(x(0.34), 0.0);
        shape.lineTo(x(0.225), -0.3);
        shape.lineTo(x(0.265), -0.36);
        shape.lineTo(x(0.145), -0.66);
        shape.lineTo(x(0.04), -0.6);
        shape.closePath();
        return shape;
      };
      ([-1, 1] as const).forEach((side) => {
        addMesh(
          torso,
          new THREE.ExtrudeGeometry(lapelShape(side), {
            depth: 0.03,
            bevelEnabled: true,
            bevelSegments: 2,
            bevelSize: 0.012,
            bevelThickness: 0.012,
            curveSegments: 6,
          }),
          lapelMat,
          [0, 0, 0.296]
        );
      });

      // Shirt collar band around the neck.
      addMesh(
        torso,
        new THREE.TorusGeometry(0.178, 0.05, 14, 36),
        shirtMat,
        [0, 0.03, 0.02],
        [1, 0.86, 1],
        [Math.PI / 2, 0, 0]
      );

      // Neck.
      addMesh(
        torso,
        new THREE.CylinderGeometry(0.162, 0.205, 0.56, 32),
        skin,
        [0, 0.15, 0.0],
        [1, 1, 0.95]
      );
      // Small shadow patch where neck meets collar.
      addMesh(
        torso,
        new THREE.SphereGeometry(0.165, 24, 16),
        skinShade,
        [0, 0.08, 0.02],
        [1, 0.55, 0.9]
      );

      // ---------------------------------------------------------------------
      // Head
      // ---------------------------------------------------------------------
      const head: Group = new THREE.Group();
      head.position.set(0, 0.62, 0.02);
      root.add(head);

      // Skull + jaw mass.
      addMesh(
        head,
        new THREE.SphereGeometry(0.42, 48, 36),
        skin,
        [0, 0.0, 0.0],
        [0.88, 1.1, 0.95]
      );
      addMesh(
        head,
        new THREE.SphereGeometry(0.3, 40, 30),
        skin,
        [0, -0.21, 0.03],
        [1.04, 0.9, 1.0]
      );
      addMesh(
        head,
        new THREE.SphereGeometry(0.1, 26, 18),
        skin,
        [0, -0.275, 0.245],
        [1.25, 0.85, 0.9]
      );

      // Ears.
      ([-1, 1] as const).forEach((side) => {
        addMesh(
          head,
          new THREE.SphereGeometry(0.082, 24, 18),
          skin,
          [side * 0.345, -0.02, 0.0],
          [0.55, 1.1, 0.85]
        );
        addMesh(
          head,
          new THREE.SphereGeometry(0.052, 18, 14),
          skinShade,
          [side * 0.367, -0.02, 0.025],
          [0.35, 0.72, 0.5]
        );
      });

      // Hair — short top cap, tight sides/back fade, small textured quiff.
      addMesh(
        head,
        new THREE.SphereGeometry(0.42, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.36),
        hairMat,
        [0, 0.01, -0.008],
        [0.9, 1.12, 1.02],
        [-0.18, 0, 0]
      );
      addMesh(
        head,
        new THREE.SphereGeometry(
          0.419,
          48,
          20,
          Math.PI / 2 + 0.65,
          Math.PI * 2 - 1.3,
          Math.PI * 0.34,
          Math.PI * 0.14
        ),
        fadeMat,
        [0, 0.01, -0.008],
        [0.9, 1.12, 1.02],
        [-0.18, 0, 0]
      );
      addMesh(
        head,
        new THREE.SphereGeometry(0.19, 32, 22),
        hairMat,
        [0, 0.36, 0.075],
        [1.35, 0.45, 0.75],
        [0.34, 0, 0]
      );
      // Sideburn wisps linking hair to beard.
      ([-1, 1] as const).forEach((side) => {
        addMesh(
          head,
          new THREE.SphereGeometry(0.055, 18, 14),
          fadeMat,
          [side * 0.318, -0.075, 0.06],
          [0.38, 1.5, 0.72]
        );
      });

      // Beard — trimmed jaw shell that reads as a short beard around the chin.
      addMesh(
        head,
        new THREE.SphereGeometry(0.3, 40, 30),
        beardMat,
        [0, -0.32, 0.045],
        [1.07, 0.52, 0.9]
      );
      // Skin muzzle patch so the beard frames the mouth rather than covering it.
      addMesh(
        head,
        new THREE.SphereGeometry(0.16, 32, 22),
        skin,
        [0, -0.168, 0.268],
        [1.12, 0.72, 0.82]
      );
      // Moustache.
      addMesh(
        head,
        new THREE.SphereGeometry(0.032, 20, 14),
        beardMat,
        [-0.055, -0.15, 0.396],
        [2.0, 0.5, 0.55],
        [0, 0, 0.2]
      );
      addMesh(
        head,
        new THREE.SphereGeometry(0.032, 20, 14),
        beardMat,
        [0.055, -0.15, 0.396],
        [2.0, 0.5, 0.55],
        [0, 0, -0.2]
      );

      // Nose.
      addMesh(
        head,
        new THREE.SphereGeometry(0.065, 28, 20),
        skinWarm,
        [0, 0.008, 0.392],
        [0.62, 1.3, 0.95]
      );
      addMesh(
        head,
        new THREE.SphereGeometry(0.056, 24, 18),
        skinWarm,
        [0, -0.076, 0.428],
        [1.05, 0.82, 1.0]
      );
      ([-1, 1] as const).forEach((side) => {
        addMesh(
          head,
          new THREE.SphereGeometry(0.04, 20, 14),
          skin,
          [side * 0.05, -0.085, 0.396],
          [0.85, 0.8, 0.9]
        );
      });

      // Eyes — groups scale vertically for blinking.
      const eyeGroups: Group[] = [];
      const irisGroups: Group[] = [];
      ([-1, 1] as const).forEach((side) => {
        const eye = new THREE.Group();
        eye.position.set(side * 0.148, 0.062, 0);
        head.add(eye);
        eyeGroups.push(eye);

        addMesh(
          eye,
          new THREE.SphereGeometry(0.074, 28, 20),
          eyeWhiteMat,
          [0, 0, 0.35],
          [1.06, 0.68, 0.52]
        );
        // Upper lash line.
        addMesh(
          eye,
          new THREE.CapsuleGeometry(0.01, 0.112, 4, 10),
          lashMat,
          [0, 0.037, 0.382],
          [1, 1, 1],
          [0, 0, Math.PI / 2 + side * 0.04]
        );

        const iris = new THREE.Group();
        iris.position.set(side * 0.148, 0.062, 0.382);
        head.add(iris);
        irisGroups.push(iris);

        addMesh(
          iris,
          new THREE.SphereGeometry(0.04, 22, 16),
          irisMat,
          [0, 0, 0],
          [1, 1, 0.32]
        );
        addMesh(
          iris,
          new THREE.SphereGeometry(0.021, 18, 12),
          pupilMat,
          [0, 0, 0.01],
          [1, 1, 0.32]
        );
        addMesh(
          iris,
          new THREE.SphereGeometry(0.009, 12, 10),
          eyeWhiteMat,
          [0.013, 0.013, 0.017],
          [1, 1, 0.6]
        );
      });

      // Eyebrows — thick, dark, separate groups so they can raise.
      const browGroups: Group[] = [];
      ([-1, 1] as const).forEach((side) => {
        const brow = new THREE.Group();
        brow.position.set(side * 0.148, 0.152, 0);
        head.add(brow);
        browGroups.push(brow);
        addMesh(
          brow,
          new THREE.CapsuleGeometry(0.022, 0.105, 6, 14),
          browMat,
          [0, 0, 0.392],
          [1.05, 1, 0.55],
          [0, 0, Math.PI / 2 - side * 0.04]
        );
      });

      // Mouth — lips + smile scaling.
      const mouth = new THREE.Group();
      mouth.position.set(0, -0.205, 0);
      head.add(mouth);
      addMesh(
        mouth,
        new THREE.SphereGeometry(0.04, 24, 16),
        lipUpperMat,
        [0, 0.004, 0.396],
        [2.25, 0.4, 0.55]
      );
      addMesh(
        mouth,
        new THREE.SphereGeometry(0.04, 24, 16),
        lipLowerMat,
        [0, -0.022, 0.394],
        [1.95, 0.48, 0.6]
      );
      addMesh(
        mouth,
        new THREE.SphereGeometry(0.03, 20, 12),
        mouthLineMat,
        [0, -0.009, 0.402],
        [2.55, 0.16, 0.36]
      );

      // ---------------------------------------------------------------------
      // Interaction state
      // ---------------------------------------------------------------------
      const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      let reduced = motionMq.matches;

      let targetYaw = 0;
      let targetPitch = 0;
      let yaw = 0;
      let pitch = 0;
      let greetAt = -1;
      let animTime = 0;
      let posed = false;

      let nextBlink = 1.9 + Math.random() * 2.4;
      let blinkStart = -1;
      let nextBrow = 3.4 + Math.random() * 3.2;
      let browStart = -1;

      const onPointerMove = (event: PointerEvent) => {
        if (reduced) return;
        const rect = mount.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        targetYaw = Math.max(-1, Math.min(1, nx / 0.85)) * 0.24;
        targetPitch = Math.max(-1, Math.min(1, ny / 0.85)) * 0.14;
      };
      const resetPointer = () => {
        targetYaw = 0;
        targetPitch = 0;
      };

      const update = (t: number, dt: number) => {
        const ease = dt > 0 ? 1 - Math.exp(-dt * 7) : 0;
        yaw += (targetYaw - yaw) * ease;
        pitch += (targetPitch - pitch) * ease;

        let nod = 0;
        let bob = 0;
        let smile = 0;
        let greetBrow = 0;
        if (greetAt >= 0) {
          const gt = t - greetAt;
          if (gt >= 1.5) {
            greetAt = -1;
          } else {
            const nodT = Math.min(gt / 1.05, 1);
            nod = Math.sin(nodT * Math.PI) * 0.16;
            bob = Math.sin(nodT * Math.PI) * -0.022;
            smile = Math.sin(Math.min(Math.max(gt / 1.25, 0), 1) * Math.PI);
            greetBrow = Math.sin(Math.min(Math.max(gt / 1.15, 0), 1) * Math.PI) * 0.03;
          }
        }

        // Blink state machine.
        let blinkAmt = 0;
        if (t > nextBlink && blinkStart < 0) blinkStart = t;
        if (blinkStart >= 0) {
          const bt = t - blinkStart;
          if (bt < 0.2) {
            const p = bt / 0.2;
            blinkAmt = p < 0.42 ? p / 0.42 : 1 - (p - 0.42) / 0.58;
          } else {
            blinkStart = -1;
            nextBlink = t + 2.8 + Math.random() * 3.0;
          }
        }

        // Occasional micro brow raise.
        let browAmt = 0;
        if (t > nextBrow && browStart < 0) browStart = t;
        if (browStart >= 0) {
          const br = t - browStart;
          if (br < 0.7) {
            browAmt = Math.sin((br / 0.7) * Math.PI) * 0.016;
          } else {
            browStart = -1;
            nextBrow = t + 4.5 + Math.random() * 4.0;
          }
        }

        const breath = Math.sin(t * 1.45);
        const sway = Math.sin(t * 0.62);

        root.position.y = breath * 0.007;
        root.rotation.z = sway * 0.008;
        torso.scale.set(1 + breath * 0.004, 1 + breath * 0.005, 1 + breath * 0.004);

        const idleYaw = Math.sin(t * 0.34) * 0.022;
        head.rotation.y = yaw + idleYaw;
        head.rotation.x = pitch + nod + Math.sin(t * 0.5) * 0.008;
        head.rotation.z = -yaw * 0.14 + sway * 0.012;
        head.position.y = 0.62 + breath * 0.004 + bob;
        head.position.x = Math.sin(t * 0.41) * 0.012;

        const yawNorm = yaw / 0.24;
        const pitchNorm = pitch / 0.14;
        irisGroups.forEach((iris, i) => {
          const side = i === 0 ? -1 : 1;
          iris.position.x = side * 0.148 + yawNorm * 0.017;
          iris.position.y = 0.062 + pitchNorm * 0.011;
        });

        const eyeScale = 1 - blinkAmt * 0.92;
        eyeGroups.forEach((eye) => {
          eye.scale.y = eyeScale;
        });

        browGroups.forEach((brow, i) => {
          const side = i === 0 ? -1 : 1;
          brow.position.y = 0.152 + browAmt + greetBrow;
          brow.rotation.z = side * browAmt * 0.9;
        });

        mouth.scale.x = 1 + smile * 0.1;
        mouth.scale.y = 1 + smile * 0.16;
      };

      // ---------------------------------------------------------------------
      // Renderer lifecycle
      // ---------------------------------------------------------------------
      let rafId = 0;
      let running = false;
      let inView = true;
      let lastNow = 0;
      let firstFramePainted = false;

      const renderOnce = () => {
        renderer.render(scene, camera);
      };

      const frame = (now: number) => {
        if (!running) return;
        const dt = Math.min(Math.max((now - lastNow) / 1000, 0), 0.05);
        lastNow = now;
        animTime += dt;
        update(animTime, dt);
        renderOnce();
        if (!firstFramePainted) {
          firstFramePainted = true;
          report("ready");
        }
        rafId = requestAnimationFrame(frame);
      };

      const start = () => {
        if (running || reduced || !inView || document.hidden) return;
        running = true;
        lastNow = performance.now();
        rafId = requestAnimationFrame(frame);
      };

      const stop = () => {
        running = false;
        cancelAnimationFrame(rafId);
      };

      const resize = () => {
        const width = mount.clientWidth;
        const height = mount.clientHeight;
        if (width === 0 || height === 0) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        const tanHalf = Math.tan(((camera.fov * Math.PI) / 180) / 2);
        const distance =
          Math.max(FRAME_HALF_HEIGHT / tanHalf, FRAME_HALF_WIDTH / (tanHalf * camera.aspect)) +
          0.45;
        camera.position.set(0, 0, distance);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        if (!posed) {
          update(0, 0);
          posed = true;
        }
        if (!running) renderOnce();
      };

      const onContextLost = (event: Event) => {
        event.preventDefault();
        stop();
        report("fallback");
      };

      canvas.addEventListener("webglcontextlost", onContextLost);

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(mount);
      resize();

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(mount);

      const onVisibility = () => {
        if (document.hidden) stop();
        else start();
      };
      document.addEventListener("visibilitychange", onVisibility);

      if (finePointer) {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("blur", resetPointer);
        document.documentElement.addEventListener("pointerleave", resetPointer);
      }

      let reducedRenderer = false;
      const onMotionChange = () => {
        reduced = motionMq.matches;
        if (reduced) {
          stop();
          resetPointer();
          yaw = 0;
          pitch = 0;
          greetAt = -1;
          update(animTime, 0);
          renderOnce();
          report("static");
        } else if (!reducedRenderer) {
          report("ready");
          start();
          if (!running) {
            update(animTime, 0);
            renderOnce();
          }
        }
      };
      motionMq.addEventListener("change", onMotionChange);

      greetRef.current = () => {
        if (reduced) return;
        if (greetAt >= 0 && animTime - greetAt < 1.5) return;
        greetAt = animTime;
        if (!running) {
          // Still respond with a single painted frame if the loop is paused.
          animTime += 0.02;
          update(animTime, 0);
          renderOnce();
        }
      };

      if (reduced) {
        reducedRenderer = true;
        update(0, 0);
        renderOnce();
        report("static");
      } else {
        // Paint the first frame immediately, then start the loop once visible.
        update(0, 0);
        renderOnce();
        start();
      }

      teardown = () => {
        greetRef.current = null;
        stop();
        motionMq.removeEventListener("change", onMotionChange);
        canvas.removeEventListener("webglcontextlost", onContextLost);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        if (finePointer) {
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("blur", resetPointer);
          document.documentElement.removeEventListener("pointerleave", resetPointer);
        }
        geometries.forEach((geometry) => geometry.dispose());
        materials.forEach((material) => material.dispose());
        renderer.dispose();
        if (canvas.parentNode === mount) mount.removeChild(canvas);
      };
    };

    void init().catch(() => {
      if (!cancelled) report("fallback");
    });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);

  return <div ref={mountRef} className="avatar-mount" aria-hidden="true" />;
});

Avatar3D.displayName = "Avatar3D";

export default Avatar3D;

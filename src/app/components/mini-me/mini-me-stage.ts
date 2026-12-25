import {
  ACESFilmicToneMapping,
  AnimationAction,
  AnimationClip,
  AnimationMixer,
  Bone,
  CanvasTexture,
  Clock,
  DirectionalLight,
  Group,
  HemisphereLight,
  LoopOnce,
  LoopRepeat,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  SRGBColorSpace,
  Scene,
  SkinnedMesh,
  Vector2,
  Vector3,
  VectorKeyframeTrack,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

/** Every move baked into mini-kannan.glb (Meshy, Mixamo skeleton). */
export type Move =
  | 'Idle_4'
  | 'Casual_Walk'
  | 'Stage_Walk'
  | 'Running'
  | 'Agree_Gesture'
  | 'Big_Heart_Gesture'
  | 'Big_Wave_Hello'
  | 'Confused_Scratch'
  | 'Formal_Bow'
  | 'Gentlemans_Bow'
  | 'Hand_on_Hip_Gesture'
  | 'Happy_Sway_Standing'
  | 'Hit_Reaction_to_Waist'
  | 'Jazz_Hands'
  | 'Joyful_Dance_with_Hand_Sway'
  | 'Listening_Gesture'
  | 'Talk_with_Hands_Open'
  | 'Talk_with_Right_Hand_Open'
  | 'Victory_Cheer'
  | 'Wave_One_Hand'
  | 'happy_jump_m';

export type Base = 'idle' | 'walk' | 'strut' | 'run' | 'listen' | 'dangle';
export type Facing = 'camera' | 'left' | 'right' | 'chat';
export type Region = 'head' | 'belly' | 'legs';

const BASE_MOVE: Record<Base, Move> = {
  idle: 'Idle_4',
  walk: 'Casual_Walk',
  strut: 'Stage_Walk',
  run: 'Running',
  listen: 'Listening_Gesture',
  dangle: 'Running',
};

/** Hands in his pockets: local rotations of arm, forearm and hand (found by posing the model). */
const POCKET: Record<'Left' | 'Right', [number, number, number, number][]> = {
  Left: [
    [0.4397, 0.1876, -0.0344, 0.8776],
    [0.0035, 0.133, 0.3964, 0.9084],
    [0.2755, -0.0778, -0.2389, 0.9279],
  ],
  Right: [
    [0.392, 0.0077, 0.1545, 0.9069],
    [0.1497, -0.1429, -0.3609, 0.9093],
    [0.2375, -0.0555, 0.2445, 0.9385],
  ],
};

/** Real travel speed of each walk cycle in metres per second, measured from his planted foot. */
const STRIDE: Partial<Record<Move, number>> = { Casual_Walk: 0.58, Stage_Walk: 0.6, Running: 3.0 };

/** Camera field of view and distance: together they fix how many pixels one metre is on screen. */
const FOV = 24;
const CAMERA_Z = 5.7;

const FACING_YAW: Record<Facing, number> = { camera: 0, right: 1.15, left: -1.15, chat: -0.55 };

/**
 * The live 3D mini Kannan: one rigged model whose moves blend into each other,
 * with the head following the cursor and small procedural touches (giggle, squash).
 */
export class MiniStage {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(FOV, 0.75, 0.1, 50);
  private readonly clock = new Clock();
  private readonly ray = new Raycaster();
  private readonly holder = new Group();
  private mixer!: AnimationMixer;
  private actions = new Map<Move, AnimationAction>();
  private mesh?: SkinnedMesh;
  private head?: Bone;
  private neck?: Bone;
  private spine?: Bone;
  private hips?: Bone;
  private shadow?: Mesh;

  private base: Base = 'idle';
  private baseAction?: AnimationAction;
  private gesture?: AnimationAction;
  private gestureDone?: () => void;
  private yaw = 0;
  private yawTarget = 0;
  private look = new Vector2();
  private lookTarget = new Vector2();
  private lookWeight = 0;
  private lookOn = false;
  private giggleUntil = 0;
  private squash = 0;
  private swing = 0;
  private swingTarget = 0;
  private frame = 0;
  private running = false;
  private hipsRest = new Vector3();
  private pocketBones: { bone: Bone; target: Quaternion }[] = [];
  private pocket = 0;
  private box = { left: 0, top: 0, width: 1, height: 1 };
  private pixelsPerMetre = 100;
  /** Called once per frame before drawing, so the page and the model move in the same frame. */
  onFrame?: (dt: number, now: number) => void;

  private constructor(private readonly canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.camera.position.set(0, 1.12, CAMERA_Z);
    this.camera.lookAt(0, 1.06, 0);

    const sky = new HemisphereLight(0xffffff, 0x8a94b8, 1.6);
    const key = new DirectionalLight(0xffffff, 2.1);
    key.position.set(2.5, 4, 5);
    const rim = new DirectionalLight(0x9db8ff, 1.1);
    rim.position.set(-3, 2.5, -3);
    this.scene.add(sky, key, rim, this.holder);
  }

  /** Loads the model; rejects when WebGL or the file is unavailable. */
  static async create(canvas: HTMLCanvasElement, url: string): Promise<MiniStage> {
    const stage = new MiniStage(canvas);
    await stage.load(url);
    return stage;
  }

  private async load(url: string): Promise<void> {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync(url);
    const model = gltf.scene;

    model.traverse((o: Object3D) => {
      if ((o as SkinnedMesh).isSkinnedMesh) {
        const m = o as SkinnedMesh;
        m.frustumCulled = false;
        this.mesh = m;
        const mat = m.material as MeshStandardMaterial;
        mat.metalness = 0;
        mat.roughness = Math.max(mat.roughness ?? 0.6, 0.55);
      }
    });
    this.head = model.getObjectByName('mixamorigHead') as Bone | undefined;
    this.neck = model.getObjectByName('mixamorigNeck') as Bone | undefined;
    this.spine = model.getObjectByName('mixamorigSpine1') as Bone | undefined;
    this.hips = model.getObjectByName('mixamorigHips') as Bone | undefined;
    this.hipsRest.copy(this.hips?.position ?? new Vector3());
    for (const side of ['Left', 'Right'] as const) {
      ['Arm', 'ForeArm', 'Hand'].forEach((part, i) => {
        const bone = model.getObjectByName(`mixamorig${side}${part}`) as Bone | undefined;
        if (bone) {
          this.pocketBones.push({ bone, target: new Quaternion(...POCKET[side][i]) });
        }
      });
    }

    this.holder.add(model);
    this.shadow = this.makeShadow();
    this.holder.add(this.shadow);

    this.mixer = new AnimationMixer(model);
    for (const clip of gltf.animations) {
      this.actions.set(clip.name as Move, this.mixer.clipAction(this.inPlace(clip)));
    }
    this.mixer.addEventListener('finished', (e) => {
      if (e.action === this.gesture) {
        this.endGesture();
      }
    });
    this.setBase('idle', 0);
  }

  /** Keeps every move on the spot: the page moves him, not the clip. */
  private inPlace(clip: AnimationClip): AnimationClip {
    for (const track of clip.tracks) {
      if (track.name === 'mixamorigHips.position' && track instanceof VectorKeyframeTrack) {
        const v = track.values;
        const x0 = v[0];
        const z0 = v[2];

        for (let i = 0; i < v.length; i += 3) {
          v[i] = x0;
          v[i + 2] = z0;
        }
      }
    }
    return clip;
  }

  private makeShadow(): Mesh {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(15,30,70,0.42)');
    grad.addColorStop(1, 'rgba(15,30,70,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    const plane = new Mesh(
      new PlaneGeometry(1.25, 0.5),
      new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false }),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0.005;
    plane.renderOrder = -1;
    return plane;
  }

  // ---------- Moves ----------

  /** The looping state he returns to after any gesture. */
  setBase(base: Base, fade = 0.3): void {
    if (base === this.base && this.baseAction) {
      return;
    }
    this.base = base;
    const next = this.actions.get(BASE_MOVE[base]);
    if (!next) {
      return;
    }
    next.reset().setLoop(LoopRepeat, Infinity);
    next.timeScale = base === 'dangle' ? 1.7 : 1;
    if (base === 'idle') {
      // Start the calm idle at a random point so it never looks like a loop restarting.
      next.time = Math.random() * next.getClip().duration;
    }
    next.play();
    if (this.gesture) {
      // A gesture is on top; switch the base underneath without a visible jump.
      next.setEffectiveWeight(0);
      this.baseAction?.fadeOut(fade);
    } else if (this.baseAction && this.baseAction !== next) {
      next.crossFadeFrom(this.baseAction, fade, false);
    }
    this.baseAction = next;
  }

  get currentBase(): Base {
    return this.base;
  }

  get busy(): boolean {
    return !!this.gesture;
  }

  /** Plays a one-off move on top of the base, then blends back. */
  play(move: Move, opts: { fade?: number; speed?: number; onDone?: () => void } = {}): void {
    const action = this.actions.get(move);
    if (!action) {
      opts.onDone?.();
      return;
    }
    const fade = opts.fade ?? 0.25;
    const from = this.gesture ?? this.baseAction;
    this.gestureDone = opts.onDone;
    action.reset().setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    action.timeScale = opts.speed ?? 1;
    action.play();
    if (from && from !== action) {
      action.crossFadeFrom(from, fade, false);
    }
    this.gesture = action;
  }

  /** Stops the current gesture early and returns to the base. */
  cancelGesture(fade = 0.2): void {
    if (this.gesture) {
      this.endGesture(fade, false);
    }
  }

  private endGesture(fade = 0.35, notify = true): void {
    const g = this.gesture;
    const done = this.gestureDone;
    this.gesture = undefined;
    this.gestureDone = undefined;
    const back = this.baseAction;
    if (back && g) {
      back.reset().play();
      back.crossFadeFrom(g, fade, false);
    }
    if (notify) {
      done?.();
    }
  }

  setFacing(facing: Facing): void {
    this.yawTarget = FACING_YAW[facing];
  }

  /** The clip's own travel speed in px/s at the current size: moving at it means no foot sliding. */
  naturalSpeed(base: Base): number {
    return (STRIDE[BASE_MOVE[base]] ?? 0.6) * this.pixelsPerMetre;
  }

  /** Walking or running speed in px/s keeps the steps in time with the movement. */
  setStride(pxPerSecond: number): void {
    const a = this.baseAction;
    if (!a || (this.base !== 'walk' && this.base !== 'run' && this.base !== 'strut')) {
      return;
    }
    const want = Math.min(2.1, Math.max(0.5, pxPerSecond / this.naturalSpeed(this.base)));
    a.timeScale += (want - a.timeScale) * 0.25;
  }

  /** Where the canvas sits on screen, given by the page each frame (no layout reads here). */
  setScreenBox(left: number, top: number, width: number, height: number): void {
    this.box = { left, top, width, height };
  }

  /** Head follows a point on the screen (client coordinates), or stops following. */
  lookAtClient(x: number | null, y = 0): void {
    if (x === null) {
      this.lookOn = false;
      return;
    }
    const r = this.box;
    const hx = r.left + r.width / 2;
    const hy = r.top + r.height * 0.3;
    const dx = (x - hx) / Math.max(window.innerWidth * 0.5, 1);
    const dy = (y - hy) / Math.max(window.innerHeight * 0.5, 1);
    this.lookTarget.set(Math.max(-1, Math.min(1, dx)), Math.max(-1, Math.min(1, dy)));
    this.lookOn = true;
  }

  giggle(ms = 900): void {
    this.giggleUntil = performance.now() + ms;
  }

  land(): void {
    this.squash = 1;
  }

  /** Sideways sway while dangling, from the pointer's speed. */
  setSwing(v: number): void {
    this.swingTarget = Math.max(-0.5, Math.min(0.5, v));
  }

  /** Which part of him sits under a screen point, or null when the point misses him. */
  regionAt(clientX: number, clientY: number): Region | null {
    if (!this.mesh) {
      return null;
    }
    const r = this.canvas.getBoundingClientRect();
    const ndc = new Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(ndc, this.camera);
    const hit = this.ray.intersectObject(this.mesh, false)[0];
    if (!hit) {
      return null;
    }
    const y = hit.point.y - this.holder.position.y;
    if (y > 1.28) {
      return 'head';
    }
    return y > 0.78 ? 'belly' : 'legs';
  }

  resize(width: number, height: number): void {
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / Math.max(height, 1);
    this.camera.updateProjectionMatrix();
    const visible = 2 * CAMERA_Z * Math.tan(((FOV / 2) * Math.PI) / 180);
    this.pixelsPerMetre = height / visible;
  }

  start(): void {
    if (this.running) {
      return;
    }
    this.running = true;
    this.clock.getDelta();
    const tick = () => {
      if (!this.running) {
        return;
      }
      this.frame = requestAnimationFrame(tick);
      const dt = Math.min(this.clock.getDelta(), 0.1);
      this.onFrame?.(dt, performance.now());
      this.update(dt);
    };
    this.frame = requestAnimationFrame(tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frame);
  }

  /** Draws one frame without running the loop (reduced motion, first paint). */
  renderOnce(): void {
    this.update(0);
  }

  private update(dt: number): void {
    this.mixer?.update(dt);
    const k = 1 - Math.exp(-dt * 7);

    // Hands slide into his pockets whenever he simply stands.
    const wantPocket = this.base === 'idle' && !this.gesture ? 1 : 0;
    this.pocket += (wantPocket - this.pocket) * (1 - Math.exp(-dt * (wantPocket ? 3.2 : 9)));
    if (this.pocket > 0.002) {
      const w = this.pocket * this.pocket * (3 - 2 * this.pocket);
      for (const p of this.pocketBones) {
        p.bone.quaternion.slerp(p.target, w);
      }
    }

    // Turning toward where he is going.
    this.yaw += (this.yawTarget - this.yaw) * k;
    this.holder.rotation.y = this.yaw;

    // Dangling sway.
    this.swing += (this.swingTarget - this.swing) * (1 - Math.exp(-dt * 5));
    this.holder.rotation.z = this.base === 'dangle' ? this.swing : this.holder.rotation.z * 0.85;

    // Landing squash.
    if (this.squash > 0.001) {
      this.squash *= Math.exp(-dt * 7);
      const s = Math.sin(this.squash * Math.PI) * 0.12;
      this.holder.scale.set(1 + s * 0.6, 1 - s, 1 + s * 0.6);
    } else {
      this.holder.scale.set(1, 1, 1);
    }

    // Head and neck follow the cursor only while he faces you.
    const wantLook = this.lookOn && Math.abs(this.yaw) < 0.7 && this.base !== 'dangle' ? 1 : 0;
    this.lookWeight += (wantLook - this.lookWeight) * (1 - Math.exp(-dt * 4));
    this.look.lerp(this.lookTarget, 1 - Math.exp(-dt * 6));
    if (this.head && this.neck && this.lookWeight > 0.01) {
      const yaw = this.look.x * 0.5 * this.lookWeight - this.yaw * 0.3 * this.lookWeight;
      const pitch = this.look.y * 0.32 * this.lookWeight;
      this.neck.rotateY(yaw * 0.4);
      this.neck.rotateX(pitch * 0.4);
      this.head.rotateY(yaw * 0.6);
      this.head.rotateX(pitch * 0.6);
    }

    // Giggle: quick, fading shakes through the chest.
    const left = this.giggleUntil - performance.now();
    if (this.spine && left > 0) {
      const t = performance.now() / 1000;
      const amp = Math.min(1, left / 600) * 0.09;
      this.spine.rotateZ(Math.sin(t * 38) * amp);
      this.spine.rotateX(Math.sin(t * 19) * amp * 0.5);
    }

    // Shadow shrinks when he leaves the ground.
    if (this.shadow && this.hips) {
      const lift = Math.max(0, this.hips.position.y - this.hipsRest.y) / Math.max(this.hipsRest.y, 1);
      const s = Math.max(0.45, 1 - lift * 2.2);
      this.shadow.scale.set(s, s, s);
      (this.shadow.material as MeshBasicMaterial).opacity = this.base === 'dangle' ? 0 : s;
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.stop();
    this.mixer?.stopAllAction();
    this.renderer.dispose();
    this.scene.traverse((o) => {
      const m = o as Mesh;
      m.geometry?.dispose?.();
      const mat = m.material as MeshStandardMaterial | undefined;
      if (mat) {
        mat.map?.dispose();
        mat.normalMap?.dispose();
        mat.roughnessMap?.dispose();
        mat.metalnessMap?.dispose();
        mat.dispose();
      }
    });
  }
}

import { Component, ElementRef, OnDestroy, afterNextRender, signal, viewChild } from '@angular/core';

import { ChatAction, SECTION_LINES, STARTER_QUESTIONS, answerFor, matchIntent } from './mini-me.knowledge';
import type { Base, Move, MiniStage, Region } from './mini-me-stage';

interface ChatMessage {
  id: number;
  from: 'bot' | 'me';
  text: string;
  actions?: ChatAction[];
}

type Mode = 'hidden' | 'lane' | 'drag' | 'fall';

const SECTIONS = ['home', 'skill', 'workflow', 'experience', 'projects', 'contact'];
const MODEL_URL = 'assets/models/mini-kannan.glb';

/** What he does on reaching a section, and for how long at most. */
const SECTION_MOVE: Record<string, [Move, number]> = {
  home: ['Big_Wave_Hello', 4200],
  skill: ['Talk_with_Right_Hand_Open', 3800],
  workflow: ['Listening_Gesture', 4200],
  experience: ['Agree_Gesture', 3600],
  projects: ['Talk_with_Hands_Open', 3800],
  contact: ['Victory_Cheer', 4200],
};

/** How he answers in the chat: a gesture that fits the topic. */
const ANSWER_MOVE: Record<string, [Move, number]> = {
  greeting: ['Big_Wave_Hello', 3600],
  thanks: ['Big_Heart_Gesture', 3800],
  bye: ['Formal_Bow', 3800],
  hire: ['Victory_Cheer', 3600],
  why: ['Victory_Cheer', 3600],
  contact: ['Talk_with_Right_Hand_Open', 3400],
  resume: ['Talk_with_Right_Hand_Open', 3400],
  personal: ['Confused_Scratch', 3400],
  terms: ['Confused_Scratch', 3400],
  certs: ['Confused_Scratch', 3400],
  'tech-unlisted': ['Confused_Scratch', 3400],
};

/** Little things he does while simply standing (hands in pockets between them). */
const IDLE_ACTS: [Move, number, string | null][] = [
  ['Happy_Sway_Standing', 5200, null],
  ['Wave_One_Hand', 3200, 'Got a question? Tap the chat button!'],
  ['Jazz_Hands', 2700, null],
  ['Big_Heart_Gesture', 4200, 'Psst… try tickling me.'],
  ['Hand_on_Hip_Gesture', 4800, null],
  ['Wave_One_Hand', 3200, 'I can share my resume. Just ask!'],
];

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

/**
 * Mini Kannan: a rigged 3D character who walks along the page as you scroll,
 * follows the cursor, reacts to touch (tickles, head pats, being picked up),
 * acts in each section and answers questions in the chat.
 */
@Component({
  selector: 'app-mini-me',
  standalone: true,
  templateUrl: './mini-me.html',
  styleUrl: './mini-me.scss',
  host: {
    '(window:resize)': 'onResize()',
    '(document:keydown.escape)': 'close()',
    '(document:visibilitychange)': 'onVisibility()',
    // Built entirely in the browser (3D canvas, live positions), so it is not hydrated.
    ngSkipHydration: 'true',
  },
})
export class MiniMe implements OnDestroy {
  protected readonly mode = signal<Mode>('hidden');
  protected readonly ready = signal(false);
  protected readonly failed = signal(false);
  protected readonly bubble = signal<string | null>(null);
  protected readonly bubbleRight = signal(false);
  protected readonly open = signal(false);
  protected readonly typing = signal(false);
  protected readonly messages = signal<ChatMessage[]>([]);
  protected readonly followUps = signal<string[]>(STARTER_QUESTIONS);
  protected readonly draft = signal('');

  private readonly guide = viewChild<ElementRef<HTMLElement>>('guide');
  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');

  protected stage?: MiniStage;
  private readonly reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private readonly seen = new Set<string>();
  private observer?: IntersectionObserver;
  private themeWatch?: MutationObserver;
  private guideW = 120;
  private guideH = 168;
  private scrollMax = 0;
  private sizeWatch?: ResizeObserver;
  private stillSince = 0;

  // Position of the guide: x from the left, lift above the ground (px).
  private x = -200;
  private lift = 0;
  private fallSpeed = 0;
  private moving = false;
  private speed = 0;
  private holdUntil = 0;
  private arrived = false;
  private pending: { move: Move; ms: number; line?: string } | null = null;

  // Touch.
  private press?: { id: number; x: number; y: number; dx: number; dy: number; region: Region; t: number };
  private dragVx = 0;
  private lastPointer = { x: 0, t: 0 };
  private tickles = 0;
  private tickleTimer?: ReturnType<typeof setTimeout>;
  private lookTimer?: ReturnType<typeof setTimeout>;

  private gestureTimer?: ReturnType<typeof setTimeout>;
  private bubbleTimer?: ReturnType<typeof setTimeout>;
  private replyTimer?: ReturnType<typeof setTimeout>;
  private idleTimer?: ReturnType<typeof setTimeout>;
  private idleRounds = 0;
  private talkFlip = false;
  private nextId = 1;

  constructor() {
    afterNextRender(() => {
      window.addEventListener('pointermove', this.pointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', this.pointerLeave);
      this.watchSections();
      this.watchTheme();
      const boot = () => void this.boot();
      if ('requestIdleCallback' in window) {
        (window as Window & { requestIdleCallback: (cb: () => void, o?: object) => number }).requestIdleCallback(boot, {
          timeout: 1800,
        });
      } else {
        setTimeout(boot, 700);
      }
    });
  }

  ngOnDestroy(): void {
    if (typeof window === 'undefined') {
      return; // pre-rendering: nothing was started
    }
    window.removeEventListener('pointermove', this.pointerMove);
    document.documentElement.removeEventListener('pointerleave', this.pointerLeave);
    this.observer?.disconnect();
    this.sizeWatch?.disconnect();
    this.themeWatch?.disconnect();
    [this.gestureTimer, this.bubbleTimer, this.replyTimer, this.idleTimer, this.tickleTimer, this.lookTimer].forEach(
      clearTimeout,
    );
    this.stage?.dispose();
  }

  // ---------- Start-up ----------

  /** Loads the 3D engine and model after the page is ready; falls back to a picture if it can't. */
  private async boot(): Promise<void> {
    const canvas = this.canvas()?.nativeElement;
    if (!canvas) {
      return;
    }
    try {
      const { MiniStage } = await import('./mini-me-stage');
      this.stage = await MiniStage.create(canvas, MODEL_URL);
    } catch {
      this.failed.set(true);
      this.x = this.laneX();
      this.mode.set('lane');
      this.applyPosition();
      this.say(SECTION_LINES['home'], 6000);
      return;
    }
    this.sizeStage();
    this.sizeWatch = new ResizeObserver(() => this.measure());
    this.sizeWatch.observe(document.body);
    this.ready.set(true);
    this.mode.set('lane');
    if (this.reduced) {
      this.x = this.laneX();
      this.arrive();
    } else {
      // Enters from the left with a calm, confident walk.
      this.x = -this.width() - 24;
      this.stage.setFacing('right');
      this.stage.setBase('strut', 0);
    }
    this.applyPosition();
    this.stage.onFrame = (dt, now) => this.loop(dt, now);
    this.stage.start();
  }

  /** Sizes are read here (on load and resize) and never inside the frame loop. */
  private measure(): void {
    const el = this.guide()?.nativeElement;
    if (el) {
      this.guideW = el.offsetWidth || this.guideW;
      this.guideH = el.offsetHeight || this.guideH;
    }
    this.scrollMax = document.documentElement.scrollHeight - window.innerHeight;
  }

  private sizeStage(): void {
    this.measure();
    const c = this.canvas()?.nativeElement;
    if (c && this.stage) {
      this.stage.resize(c.clientWidth, c.clientHeight);
    }
  }

  protected onResize(): void {
    this.sizeStage();
    // A narrower screen (rotation, window resize): step back into view at once.
    const maxX = window.innerWidth - this.width() - 8;
    if (this.ready() && this.mode() === 'lane' && this.x > maxX) {
      this.x = Math.max(0, maxX);
      this.applyPosition();
    }
  }

  protected onVisibility(): void {
    if (!this.stage) {
      return;
    }
    if (document.hidden) {
      this.stage.stop();
    } else {
      this.stage.start();
    }
  }

  // ---------- Movement ----------

  private width(): number {
    return this.guideW;
  }

  private phone(): boolean {
    return window.innerWidth <= 640;
  }

  /** Where on the bottom lane he belongs for the current scroll position. */
  private laneX(): number {
    const vw = window.innerWidth;
    const start = this.phone() ? 2 : 10;
    const end = Math.max(start, vw - this.width() - (this.phone() ? 66 : 96));
    const max = this.scrollMax;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    return this.reduced ? start : Math.round(start + progress * (end - start));
  }

  /** Beside the open chat panel on wider screens, so he talks to you from there. */
  private chatX(): number {
    const panel = Math.min(390, window.innerWidth - 48);
    return Math.min(24 + panel + 4, window.innerWidth - this.width() - 8);
  }

  /** Runs inside the 3D stage's frame, so the page position and the model move together. */
  private loop(dt: number, now: number): void {
    const stage = this.stage;
    if (!stage) {
      return;
    }

    const mode = this.mode();
    if (mode === 'drag') {
      this.applyPosition();
      return;
    }
    if (mode === 'fall') {
      this.fallSpeed += 2600 * dt;
      this.lift -= this.fallSpeed * dt;
      if (this.lift <= 0) {
        this.lift = 0;
        this.landed();
      }
      this.applyPosition();
      return;
    }

    const entering = !this.arrived;
    const target = this.open() && !this.phone() ? this.chatX() : this.laneX();
    const dx = target - this.x;
    const dist = Math.abs(dx);
    const held = now < this.holdUntil;
    // Small scroll steps don't make him start walking; he waits for a real distance.
    const go = this.moving ? dist > 1 : dist > (entering ? 1 : 26);
    if (!held && go) {
      let base: Base;
      let want: number;
      if (this.reduced) {
        base = 'idle';
        want = Infinity;
      } else if (entering) {
        base = 'strut';
        want = stage.naturalSpeed('strut') * 1.6;
      } else {
        // A brisk walk for short trips, a jog when the page has moved far ahead of him.
        const runNow = stage.currentBase === 'run' ? dist > 90 : dist > 220;
        base = runNow ? 'run' : 'walk';
        want = runNow ? stage.naturalSpeed('run') : stage.naturalSpeed('walk') * 1.9;
      }
      // Glide to a stop instead of halting on the spot.
      want = Math.min(want, Math.max(dist * 3.2, entering ? 90 : 60));
      this.speed += (want - this.speed) * (1 - Math.exp(-dt * 5));
      const step = this.reduced ? dist : Math.min(dist, Math.max(this.speed, 30) * dt);
      this.x += Math.sign(dx) * step;
      if (!this.moving) {
        this.moving = true;
        if (!entering) {
          stage.cancelGesture(0.25);
          this.bubble.set(null);
        }
        this.resetIdle();
      }
      stage.setFacing(dx > 0 ? 'right' : 'left');
      stage.setBase(base, 0.35);
      stage.setStride(this.speed);
      this.stillSince = 0;
    } else if (this.moving) {
      this.moving = false;
      this.speed = 0;
      this.stillSince = now;
      stage.setBase(this.restingBase(), 0.4);
    } else if (this.stillSince && now - this.stillSince > 280) {
      // Turn to you only once he has really stopped, so short pauses don't make him twitch.
      this.stillSince = 0;
      this.stopped();
    }
    this.bubbleRight.set(this.x > window.innerWidth / 2);
    this.applyPosition();
  }

  private applyPosition(): void {
    const el = this.guide()?.nativeElement;
    if (el) {
      el.style.transform = `translate3d(${this.x.toFixed(2)}px, ${(-this.lift).toFixed(2)}px, 0)`;
    }
    const top = window.innerHeight - 4 - this.guideH - this.lift;
    this.stage?.setScreenBox(this.x, top, this.guideW, this.guideH);
  }

  /** He has come to a stop: face you, then do whatever was waiting. */
  private stopped(): void {
    const stage = this.stage!;
    stage.setFacing(this.open() ? 'chat' : 'camera');
    stage.setBase(this.restingBase(), 0.4);
    if (!this.arrived) {
      this.arrive();
      return;
    }
    const next = this.pending;
    this.pending = null;
    if (next) {
      this.act(next.move, next.ms, next.line);
    }
    this.resetIdle();
  }

  private restingBase(): Base {
    return this.open() && this.draft().trim() && !this.typing() ? 'listen' : 'idle';
  }

  /** First stop after walking in: a gentleman's bow as the welcome, then hands in pockets. */
  private arrive(): void {
    this.arrived = true;
    this.seen.add('home');
    this.stage?.setFacing('camera');
    this.stage?.setBase('idle', 0.4);
    this.act('Gentlemans_Bow', 5600, SECTION_LINES['home'], true);
  }

  // ---------- Actions ----------

  /** Plays a move (cut short after ms) with an optional speech bubble. */
  private act(move: Move, ms: number, line?: string, hold = false): void {
    const stage = this.stage;
    if (line) {
      this.say(line, Math.max(ms, 4200));
    }
    if (!stage) {
      return;
    }
    clearTimeout(this.gestureTimer);
    stage.play(move);
    this.gestureTimer = setTimeout(() => stage.cancelGesture(0.4), ms);
    if (hold) {
      this.holdUntil = performance.now() + ms;
    }
    this.resetIdle();
  }

  private say(line: string, ms = 4800): void {
    if (this.open() && !this.phone()) {
      return;
    }
    this.bubble.set(line);
    clearTimeout(this.bubbleTimer);
    this.bubbleTimer = setTimeout(() => this.bubble.set(null), ms);
  }

  private watchSections(): void {
    this.observer = new IntersectionObserver(
      (entries) => entries.filter((e) => e.isIntersecting).forEach((e) => this.reach(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.map((id) => document.getElementById(id)).forEach((el) => el && this.observer!.observe(el));
  }

  /** Reaching a section: its move and line the first time only. */
  private reach(id: string): void {
    if (this.open() || this.seen.has(id) || !this.arrived) {
      return;
    }
    this.seen.add(id);
    const [move, ms] = SECTION_MOVE[id] ?? ['Agree_Gesture', 3000];
    const line = SECTION_LINES[id];
    if (this.moving) {
      this.pending = { move, ms, line };
    } else {
      this.act(move, ms, line);
    }
  }

  private watchTheme(): void {
    this.themeWatch = new MutationObserver(() => {
      if (!this.ready() || this.open() || this.mode() !== 'lane') {
        return;
      }
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) {
        this.act('Hand_on_Hip_Gesture', 3600, 'Lights off! Nice and cosy.', true);
      } else {
        this.act('Agree_Gesture', 2600, 'Ahh, bright again!', true);
      }
    });
    this.themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /** Standing quietly with hands in pockets; now and then a small cute move (a few times at most). */
  private resetIdle(): void {
    clearTimeout(this.idleTimer);
    if (this.idleRounds >= IDLE_ACTS.length * 2 || this.reduced) {
      return;
    }
    this.idleTimer = setTimeout(() => {
      if (this.open() || this.moving || this.mode() !== 'lane' || this.stage?.busy) {
        this.resetIdle();
        return;
      }
      const [move, ms, line] = IDLE_ACTS[this.idleRounds % IDLE_ACTS.length];
      this.idleRounds++;
      this.act(move, ms, line ?? undefined);
    }, 12000);
  }

  // ---------- Touch: tickle, head pat, pick up ----------

  /** Plain listeners (not Angular bindings), so moving the mouse never re-checks the page. */
  private readonly pointerMove = (e: PointerEvent) => this.onPointerMove(e);
  private readonly pointerLeave = () => this.stage?.lookAtClient(null);

  private onPointerMove(e: PointerEvent): void {
    if (this.press && e.pointerId === this.press.id) {
      this.dragMove(e);
      return;
    }
    if (e.pointerType === 'mouse') {
      this.stage?.lookAtClient(e.clientX, e.clientY);
    }
  }

  protected onPress(e: PointerEvent): void {
    if (!this.stage || this.mode() !== 'lane') {
      return;
    }
    const region = this.stage.regionAt(e.clientX, e.clientY);
    if (!region) {
      return;
    }
    e.preventDefault();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const rect = this.guide()!.nativeElement.getBoundingClientRect();
    this.press = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      dx: e.clientX - rect.left,
      dy: rect.bottom - e.clientY,
      region,
      t: performance.now(),
    };
    this.lastPointer = { x: e.clientX, t: performance.now() };
  }

  private dragMove(e: PointerEvent): void {
    const p = this.press!;
    if (this.mode() !== 'drag') {
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 9) {
        return;
      }
      this.mode.set('drag');
      this.moving = false;
      clearTimeout(this.gestureTimer);
      this.stage?.cancelGesture(0.15);
      this.stage?.setFacing('camera');
      this.stage?.setBase('dangle', 0.2);
      this.say(pick(['Whoa! Put me down!', 'Hey, where are we going?', 'Wheee!']), 2600);
    }
    const now = performance.now();
    const dtp = Math.max(now - this.lastPointer.t, 1);
    this.dragVx = ((e.clientX - this.lastPointer.x) / dtp) * 1000;
    this.lastPointer = { x: e.clientX, t: now };
    const w = this.width();
    this.x = Math.min(Math.max(e.clientX - p.dx, -w * 0.3), window.innerWidth - w * 0.7);
    this.lift = Math.min(Math.max(window.innerHeight - e.clientY - p.dy - 8, 0), window.innerHeight - 180);
    this.stage?.setSwing(-this.dragVx / 2200);
  }

  protected onRelease(e: PointerEvent): void {
    const p = this.press;
    if (!p || e.pointerId !== p.id) {
      return;
    }
    this.press = undefined;
    if (this.mode() === 'drag') {
      this.stage?.setSwing(0);
      if (this.lift > 6 && !this.reduced) {
        this.fallSpeed = 0;
        this.mode.set('fall');
      } else {
        this.lift = 0;
        this.landed();
      }
      return;
    }
    if (performance.now() - p.t < 700) {
      this.touched(p.region, e.clientX, e.clientY);
    }
  }

  protected onCancel(): void {
    if (this.press && this.mode() === 'drag') {
      this.lift = 0;
      this.landed();
    }
    this.press = undefined;
  }

  private landed(): void {
    this.mode.set('lane');
    this.applyPosition();
    const stage = this.stage!;
    stage.setBase('idle', 0.15);
    stage.land();
    this.act('happy_jump_m', 2400, pick(['Phew! Safe landing.', 'Back on my feet!', 'That was fun. Again?']), true);
  }

  /** A tap on his head, belly or legs. */
  private touched(region: Region, cx: number, cy: number): void {
    const stage = this.stage!;
    stage.setFacing('camera');
    if (cx || cy) {
      stage.lookAtClient(cx, cy);
      clearTimeout(this.lookTimer);
      this.lookTimer = setTimeout(() => stage.lookAtClient(null), 2200);
    }

    if (region === 'head') {
      this.act(
        'Big_Heart_Gesture',
        3400,
        pick(['Hehe, thank you!', 'Aww, head pats!', 'That made my day. Ask me anything?']),
        true,
      );
      return;
    }
    if (region === 'legs') {
      this.act('Confused_Scratch', 3000, pick(['Hey, careful with my shoes!', 'Those are fresh white sneakers!']), true);
      return;
    }

    // Belly and sides: tickles get stronger the more you poke.
    this.tickles++;
    clearTimeout(this.tickleTimer);
    this.tickleTimer = setTimeout(() => (this.tickles = 0), 2600);
    if (this.tickles >= 5) {
      this.tickles = 0;
      stage.giggle(2400);
      this.act('Joyful_Dance_with_Hand_Sway', 5200, 'Okay, you win! I can’t stop laughing!', true);
    } else if (this.tickles >= 3) {
      stage.giggle(1600);
      this.act('happy_jump_m', 2600, pick(['Hahaha! Stop it!', 'Hahaha, that tickles so much!']), true);
    } else {
      stage.giggle(this.tickles === 1 ? 900 : 1300);
      this.act('Hit_Reaction_to_Waist', 1800, this.tickles === 1 ? 'Hehe! That tickles!' : 'Hehehe! Not there!', true);
    }
  }

  /** Keyboard: Enter or Space on him gives a gentle tickle. */
  protected onKeyTickle(e: Event): void {
    e.preventDefault();
    if (this.stage && this.mode() === 'lane') {
      this.touched('belly', 0, 0);
    }
  }

  // ---------- Chat ----------

  protected toggle(): void {
    if (this.open()) {
      this.close();
    } else {
      this.openChat();
    }
  }

  protected openChat(): void {
    this.bubble.set(null);
    this.open.set(true);
    this.stage?.cancelGesture();
    if (this.messages().length === 0) {
      this.push('bot', "Hello! I'm mini Kannan. Ask me about my skills, projects, experience or education, or tap a question below.");
    }
    setTimeout(() => {
      this.input()?.nativeElement.focus({ preventScroll: true });
      this.scrollDown();
    }, 220);
  }

  protected close(): void {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    this.stage?.setBase('idle');
    this.act('Wave_One_Hand', 2600, 'Come back anytime!');
  }

  protected send(event?: Event): void {
    event?.preventDefault();
    const question = this.draft().trim();
    if (question) {
      this.ask(question);
    }
  }

  protected ask(question: string): void {
    if (this.typing()) {
      return;
    }
    this.draft.set('');
    const field = this.input()?.nativeElement;
    if (field) {
      field.value = '';
    }
    this.push('me', question);
    this.typing.set(true);
    this.followUps.set([]);
    this.stage?.setBase('listen');

    const intent = matchIntent(question)?.id ?? 'fallback';
    const answer = answerFor(question);
    const delay = this.reduced ? 150 : 650 + Math.min(700, answer.text.length * 2);
    clearTimeout(this.replyTimer);
    this.replyTimer = setTimeout(() => {
      this.typing.set(false);
      this.stage?.setBase('idle');
      this.push('bot', answer.text, answer.actions);
      this.followUps.set(answer.followUps ?? STARTER_QUESTIONS.slice(0, 3));
      this.answerMove(intent);
    }, delay);
  }

  private answerMove(intent: string): void {
    if (!this.stage || (this.phone() && this.open())) {
      return;
    }
    let move: [Move, number] | undefined =
      intent === 'fallback' ? ['Confused_Scratch', 3400] : ANSWER_MOVE[intent];
    if (!move) {
      this.talkFlip = !this.talkFlip;
      move = [this.talkFlip ? 'Talk_with_Hands_Open' : 'Talk_with_Right_Hand_Open', 3600];
    }
    if (this.moving || !this.arrived) {
      // Still walking over to the chat: answer with the gesture once he has stopped.
      this.pending = { move: move[0], ms: move[1] };
      return;
    }
    this.act(move[0], move[1]);
  }

  protected runAction(action: ChatAction, event: Event): void {
    if (action.kind !== 'section') {
      return;
    }
    event.preventDefault();
    document.getElementById(action.target)?.scrollIntoView({ behavior: this.reduced ? 'auto' : 'smooth', block: 'start' });
    if (this.phone()) {
      this.close();
    }
  }

  protected onDraft(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
    if (this.stage && !this.typing() && !this.stage.busy) {
      this.stage.setBase(this.draft().trim() ? 'listen' : 'idle');
    }
  }

  private push(from: ChatMessage['from'], text: string, actions?: ChatAction[]): void {
    this.messages.update((list) => [...list, { id: this.nextId++, from, text, actions }]);
    setTimeout(() => this.scrollDown(), 0);
  }

  private scrollDown(): void {
    const el = this.list()?.nativeElement;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: this.reduced ? 'auto' : 'smooth' });
    }
  }
}

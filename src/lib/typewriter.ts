export interface StreamingTypewriterOptions {
  onUpdate: (visibleText: string) => void;
  signal?: AbortSignal;
  baseCps?: number;
  acceleration?: number;
  maxCps?: number;
}

const DEFAULT_BASE_CPS = 60;
const DEFAULT_ACCELERATION = 0.45;
const DEFAULT_MAX_CPS = 480;

/**
 * Reveals streamed text one character (code point) at a time using requestAnimationFrame.
 * The reveal rate accelerates with the backlog so bursts still finish quickly,
 * while slowly arriving tokens type out live at a natural pace.
 */
export class StreamingTypewriter {
  private readonly onUpdate: (visibleText: string) => void;
  private readonly signal?: AbortSignal;
  private readonly baseCps: number;
  private readonly acceleration: number;
  private readonly maxCps: number;

  private buffer = "";
  private chars: string[] = [];
  private visible = 0;
  private carry = 0;
  private rafId: number | null = null;
  private lastTs = 0;
  private sourceDone = false;
  private stopped = false;
  private drainResolve: (() => void) | null = null;

  constructor({
    onUpdate,
    signal,
    baseCps = DEFAULT_BASE_CPS,
    acceleration = DEFAULT_ACCELERATION,
    maxCps = DEFAULT_MAX_CPS,
  }: StreamingTypewriterOptions) {
    this.onUpdate = onUpdate;
    this.signal = signal;
    this.baseCps = baseCps;
    this.acceleration = acceleration;
    this.maxCps = maxCps;
    if (signal?.aborted) {
      this.stopped = true;
    } else {
      signal?.addEventListener("abort", this.handleAbort, { once: true });
    }
  }

  /** Appends a newly received delta to the reveal buffer. */
  push(delta: string): void {
    if (this.stopped || !delta) return;
    this.buffer += delta;
    for (const char of delta) {
      this.chars.push(char);
    }
    this.wake();
  }

  /** Marks the source as complete and resolves once every character has been revealed. */
  finish(): Promise<void> {
    this.sourceDone = true;
    if (this.stopped || this.visible >= this.chars.length) {
      this.stop();
      return Promise.resolve();
    }
    this.wake();
    return new Promise<void>((resolve) => {
      this.drainResolve = resolve;
    });
  }

  /** Reveals everything received so far immediately and stops animating (used on errors). */
  flush(): void {
    if (this.stopped) return;
    if (this.visible < this.chars.length) {
      this.visible = this.chars.length;
      this.onUpdate(this.buffer);
    }
    this.stop();
  }

  private readonly handleAbort = () => {
    this.stop();
  };

  private stop(): void {
    this.stopped = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.signal?.removeEventListener("abort", this.handleAbort);
    const resolve = this.drainResolve;
    this.drainResolve = null;
    resolve?.();
  }

  private wake(): void {
    if (this.stopped || this.rafId !== null) return;
    this.lastTs = 0;
    this.rafId = requestAnimationFrame(this.tick);
  }

  private readonly tick = (ts: number): void => {
    this.rafId = null;
    if (this.stopped) return;

    const dt = this.lastTs ? Math.min(0.05, (ts - this.lastTs) / 1000) : 1 / 60;
    this.lastTs = ts;

    const pending = this.chars.length - this.visible;
    if (pending > 0) {
      const cps = Math.min(this.maxCps, this.baseCps + pending * this.acceleration);
      this.carry += dt * cps;
      const step = Math.floor(this.carry);
      if (step > 0) {
        this.carry -= step;
        this.visible = Math.min(this.chars.length, this.visible + step);
        this.onUpdate(this.chars.slice(0, this.visible).join(""));
      }
    }

    if (this.visible >= this.chars.length) {
      if (this.sourceDone) {
        this.stop();
        return;
      }
      // Caught up with the stream; pause until the next delta arrives.
      this.lastTs = 0;
      this.carry = 0;
      return;
    }

    this.rafId = requestAnimationFrame(this.tick);
  };
}

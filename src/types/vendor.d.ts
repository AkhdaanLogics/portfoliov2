declare module "@/vendor/locomotive-scroll.min.js" {
  type LocomotiveOptions = {
    el: Element | string;
    smooth?: boolean;
    [key: string]: unknown;
  };

  export type LocomotiveScrollInstance = {
    on(event: string, handler: (...args: unknown[]) => void): void;
    update(): void;
    destroy(): void;
    start(): void;
    stop(): void;
    scrollTo(target: unknown, ...args: unknown[]): void;
    setScroll(x: number, y: number, ...args: unknown[]): void;
    scroll?: { instance?: { scroll?: { x?: number; y?: number } } };
  };

  export default class LocomotiveScroll implements LocomotiveScrollInstance {
    constructor(options: LocomotiveOptions);
    on(event: string, handler: (...args: unknown[]) => void): void;
    update(): void;
    destroy(): void;
    start(): void;
    stop(): void;
    scrollTo(target: unknown, ...args: unknown[]): void;
    setScroll(x: number, y: number, ...args: unknown[]): void;
    scroll?: { instance?: { scroll?: { x?: number; y?: number } } };
  }
}

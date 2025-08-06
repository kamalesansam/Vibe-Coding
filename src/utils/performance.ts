export class PerformanceMonitor {
  private fps: number = 0;
  private frameCount: number = 0;
  private lastTime: number = 0;
  private isMonitoring: boolean = false;

  start() {
    if (this.isMonitoring) return;
    this.isMonitoring = true;
    this.monitor();
  }

  stop() {
    this.isMonitoring = false;
  }

  private monitor() {
    if (!this.isMonitoring) return;

    const now = performance.now();
    this.frameCount++;

    if (now - this.lastTime >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / (now - this.lastTime));
      this.frameCount = 0;
      this.lastTime = now;

      if (this.fps < 30) {
        document.documentElement.classList.add('low-performance');
      } else {
        document.documentElement.classList.remove('low-performance');
      }
    }

    requestAnimationFrame(() => this.monitor());
  }

  getFPS(): number {
    return this.fps;
  }
}

export const performanceMonitor = new PerformanceMonitor();

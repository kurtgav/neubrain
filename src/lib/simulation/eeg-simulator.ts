export interface EEGData {
    timestamp: number;
    alpha: number;
    beta: number;
    theta: number;
    gamma: number;
    cognitiveLoad: number;
    stressLevel: number;
    attentionSpan: number;
    spatialData: number[][]; // 8x8 grid for heatmap
}

export class EEGSimulator {
    private interval: NodeJS.Timeout | null = null;
    private subscribers: ((data: EEGData) => void)[] = [];

    constructor() { }

    public start(frequencyMs: number = 100) {
        if (this.interval) return;

        this.interval = setInterval(() => {
            const data = this.generateSample();
            this.subscribers.forEach((cb) => cb(data));
        }, frequencyMs);
    }

    public stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    public subscribe(callback: (data: EEGData) => void) {
        this.subscribers.push(callback);
        return () => {
            this.subscribers = this.subscribers.filter((s) => s !== callback);
        };
    }

    private generateSample(): EEGData {
        const time = Date.now();

        // Wave intensities (0-100)
        const alpha = 40 + Math.sin(time / 1000) * 20 + Math.random() * 5;
        const beta = 30 + Math.cos(time / 800) * 15 + Math.random() * 5;
        const theta = 20 + Math.sin(time / 1500) * 10 + Math.random() * 5;
        const gamma = 10 + Math.random() * 5;

        // Derived metrics
        const cognitiveLoad = (beta * 1.5 + gamma * 2) / 2.5;
        const stressLevel = Math.max(0, Math.min(100, (beta / alpha) * 50 + Math.random() * 10));
        const attentionSpan = Math.max(0, Math.min(100, (theta / alpha) * 40 + beta / 2));

        // Spatial grid (8x8) for heatmap
        const spatialData: number[][] = [];
        for (let i = 0; i < 8; i++) {
            spatialData[i] = [];
            for (let j = 0; j < 8; j++) {
                // Create some patterns based on region coordinates (Frontal, Parietal, etc.)
                const frontalBias = i < 2 ? 20 : 0;
                const occipitalBias = i > 5 ? 15 : 0;
                const val = Math.max(0, Math.min(100,
                    30 +
                    Math.sin(time / 2000 + i + j) * 20 +
                    frontalBias +
                    occipitalBias +
                    Math.random() * 10
                ));
                spatialData[i][j] = val;
            }
        }

        return {
            timestamp: time,
            alpha,
            beta,
            theta,
            gamma,
            cognitiveLoad,
            stressLevel,
            attentionSpan,
            spatialData,
        };
    }
}

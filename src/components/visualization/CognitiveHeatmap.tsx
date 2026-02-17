'use client';

import React, { useRef, useEffect } from 'react';
import styles from './CognitiveHeatmap.module.css';

interface CognitiveHeatmapProps {
    data: number[][]; // 8x8 grid
}

const CognitiveHeatmap: React.FC<CognitiveHeatmapProps> = ({ data }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const draw = () => {
            const width = canvas.width;
            const height = canvas.height;
            const cellSizeX = width / 8;
            const cellSizeY = height / 8;

            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < 8; i++) {
                for (let j = 0; j < 8; j++) {
                    const val = data[i][j];
                    // Map value to color (Blue to Purple to Red)
                    // 0 = Blue, 50 = Purple, 100 = Red
                    let hue = 220 - (val / 100) * 120; // 220 (Blue) to 100 (Greenish) - wait, let's do Cyan to Red
                    // Actually, let's use the theme colors: Cyan (#00f0ff) to Purple (#7000ff) to Red (#ff0055)

                    let r, g, b;
                    if (val < 50) {
                        // Mix Cyan (0, 240, 255) and Purple (112, 0, 255)
                        const ratio = val / 50;
                        r = Math.floor(0 * (1 - ratio) + 112 * ratio);
                        g = Math.floor(240 * (1 - ratio) + 0 * ratio);
                        b = 255;
                    } else {
                        // Mix Purple (112, 0, 255) and Red (255, 0, 85)
                        const ratio = (val - 50) / 50;
                        r = Math.floor(112 * (1 - ratio) + 255 * ratio);
                        g = 0;
                        b = Math.floor(255 * (1 - ratio) + 85 * ratio);
                    }

                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.3 + (val / 100) * 0.7})`;

                    // Draw cell with slight spacing
                    const x = j * cellSizeX;
                    const y = i * cellSizeY;

                    // Draw a rounded rectangle for a smoother "organic" look
                    const padding = 2;
                    drawRoundedRect(ctx, x + padding, y + padding, cellSizeX - padding * 2, cellSizeY - padding * 2, 4);
                }
            }

            // Add "Neural Mesh" overlay
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let i = 0; i <= 8; i++) {
                ctx.moveTo(0, i * cellSizeY);
                ctx.lineTo(width, i * cellSizeY);
                ctx.moveTo(i * cellSizeX, 0);
                ctx.lineTo(i * cellSizeX, height);
            }
            ctx.stroke();
        };

        draw();
    }, [data]);

    // Helper inside effect doesn't work well, but for simplicity:
    const drawRoundedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) => {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.fill();
    };

    return (
        <div className={styles.container}>
            <div className={styles.label}>LIVE COGNITIVE HEATMAP</div>
            <canvas
                ref={canvasRef}
                width={400}
                height={400}
                className={styles.canvas}
            />
            <div className={styles.legend}>
                <span>LO STRESS</span>
                <div className={styles.gradientBar}></div>
                <span>HI STRESS</span>
            </div>
        </div>
    );
};

export default CognitiveHeatmap;

'use client';

import React, { useState } from 'react';
import styles from './SimulationPro.module.css';
import { Play, Square, Zap, AlertTriangle, Battery, RefreshCw } from 'lucide-react';

const SimulationPro = () => {
    const [activeEvent, setActiveEvent] = useState<string | null>(null);

    const triggerEvent = (name: string) => {
        setActiveEvent(name);
        setTimeout(() => setActiveEvent(null), 3000);
    };

    return (
        <div className={styles.container}>
            <h2 className="neon-text">SIMULATION CONTROL PRO</h2>
            <p className={styles.intro}>Tweak neural environment parameters and trigger synthetic cognitive events.</p>

            <div className={styles.grid}>
                {/* Controls */}
                <div className={styles.controlPanel}>
                    <h3>ENVIRONMENT CONFIG</h3>
                    <div className={styles.controlGroup}>
                        <label>Baseline Cognitive Load</label>
                        <input type="range" className={styles.slider} />
                    </div>
                    <div className={styles.controlGroup}>
                        <label>Neuro-Noise Sensitivity</label>
                        <input type="range" className={styles.slider} />
                    </div>
                    <button className={styles.btnReset}><RefreshCw size={14} /> RESET PARAMETERS</button>
                </div>

                {/* Event Triggers */}
                <div className={styles.triggerPanel}>
                    <h3>NEURAL EVENT TRIGGERS</h3>
                    <div className={styles.triggerGrid}>
                        <button
                            className={`${styles.triggerBtn} ${activeEvent === 'Fatigue' ? styles.active : ''}`}
                            onClick={() => triggerEvent('Fatigue')}
                        >
                            <Battery size={20} />
                            <span>MOCK FATIGUE</span>
                        </button>
                        <button
                            className={`${styles.triggerBtn} ${activeEvent === 'Stress' ? styles.active : ''}`}
                            onClick={() => triggerEvent('Stress')}
                        >
                            <Zap size={20} />
                            <span>ACUTE STRESS</span>
                        </button>
                        <button
                            className={`${styles.triggerBtn} ${activeEvent === 'Seizure' ? styles.active : ''}`}
                            onClick={() => triggerEvent('Seizure')}
                        >
                            <AlertTriangle size={20} />
                            <span>ANOMALY SPIKE</span>
                        </button>
                    </div>

                    {activeEvent && (
                        <div className={styles.statusToast}>
                            <Zap size={14} className={styles.pulseIcon} />
                            INJECTING {activeEvent.toUpperCase()} PHENOMENON...
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.monitor}>
                <h3>SIMULATOR STATUS</h3>
                <div className={styles.statusLine}>
                    <span className={styles.pulseDot}></span>
                    <span>SYNCED WITH VIRTUAL EEG HARDWARE (ID: NB-8821)</span>
                </div>
            </div>
        </div>
    );
};

export default SimulationPro;

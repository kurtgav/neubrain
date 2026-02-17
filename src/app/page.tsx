'use client';

import React, { useState, useEffect, useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import CognitiveHeatmap from '@/components/visualization/CognitiveHeatmap';
import CommunityMap from '@/components/visualization/CommunityMap';
import AnalysisLab from '@/components/visualization/AnalysisLab';
import KnowledgeBase from '@/components/visualization/KnowledgeBase';
import SimulationPro from '@/components/visualization/SimulationPro';
import CommunityLab from '@/components/visualization/CommunityLab';
import Settings from '@/components/visualization/Settings';
import MetricCard from '@/components/widgets/MetricCard';
import { EEGSimulator, EEGData } from '@/lib/simulation/eeg-simulator';
import styles from './page.module.css';

export default function DashboardPage() {
    const [data, setData] = useState<EEGData | null>(null);
    const [history, setHistory] = useState<EEGData[]>([]);
    const [currentView, setCurrentView] = useState('dashboard');
    const simulator = useMemo(() => new EEGSimulator(), []);

    useEffect(() => {
        simulator.start(500);
        const unsubscribe = simulator.subscribe((newData: EEGData) => {
            setData(newData);
            setHistory(prev => [...prev.slice(-20), newData]); // Keep last 20 points
        });

        return () => {
            unsubscribe();
            simulator.stop();
        };
    }, [simulator]);

    if (!data) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <span>INITIALIZING NEURAL LINK...</span>
            </div>
        );
    }

    const renderView = () => {
        switch (currentView) {
            case 'dashboard':
                return (
                    <div className={styles.dashboardGrid}>
                        {/* Main Content Area */}
                        <div className={styles.contentColumn}>
                            {/* Top Row: Heatmap & Metrics */}
                            <div className={styles.topSection}>
                                <section className={styles.mainCanvas}>
                                    <CognitiveHeatmap data={data.spatialData} />
                                </section>

                                <aside className={styles.kpiPanel}>
                                    <MetricCard
                                        label="Cognitive Load"
                                        value={data.cognitiveLoad.toFixed(1)}
                                        unit="CLI"
                                        trend={data.cognitiveLoad > 50 ? 'up' : 'stable'}
                                        color="var(--accent-primary)"
                                        icon="🧠"
                                    />
                                    <MetricCard
                                        label="Stress Index"
                                        value={data.stressLevel.toFixed(1)}
                                        unit="SFI"
                                        trend={data.stressLevel > 70 ? 'up' : 'down'}
                                        color="var(--accent-alert)"
                                        icon="⚠️"
                                    />
                                    <MetricCard
                                        label="Attention Span"
                                        value={data.attentionSpan.toFixed(1)}
                                        unit="ASE"
                                        trend="stable"
                                        color="var(--accent-success)"
                                        icon="🎯"
                                    />
                                </aside>
                            </div>

                            {/* Analysis Lab Section */}
                            <section className={styles.analysisSection}>
                                <AnalysisLab history={history} />
                            </section>
                        </div>

                        {/* Right Sidebar Area: Map & Community */}
                        <div className={styles.sidebarColumn}>
                            <CommunityMap />

                            <div className={styles.leaderboard}>
                                <h3>COMMUNITY ENGAGEMENT</h3>
                                <div className={styles.leaderboardList}>
                                    <LeaderboardItem rank={1} name="Kurt Gavin" points={1420} />
                                    <LeaderboardItem rank={2} name="Neoron Lopez" points={1280} />
                                    <LeaderboardItem rank={3} name="Vince Arbutante" points={1150} />
                                </div>
                            </div>

                            <div className={styles.signalsPanel}>
                                <h3 className={styles.sectionTitle}>REAL-TIME WAVEFORMS</h3>
                                <div className={styles.signalsGrid}>
                                    <SignalItem label="ALPHA" value={data.alpha} color="var(--accent-primary)" />
                                    <SignalItem label="BETA" value={data.beta} color="var(--accent-secondary)" />
                                    <SignalItem label="THETA" value={data.theta} color="#ffaa00" />
                                    <SignalItem label="GAMMA" value={data.gamma} color="var(--accent-success)" />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'knowledge':
                return <KnowledgeBase />;
            case 'simulation':
                return <SimulationPro />;
            case 'community':
                return <CommunityLab />;
            case 'analytics':
                return <section className={styles.analysisSection}><AnalysisLab history={history} /></section>;
            case 'settings':
                return <Settings />;
            default:
                return <div className={styles.placeholderView}><h2 className="neon-text">{currentView.toUpperCase()}</h2><p>View is under construction.</p></div>;
        }
    };

    return (
        <DashboardLayout currentView={currentView} onNavigate={setCurrentView}>
            {renderView()}
        </DashboardLayout>
    );
}

function SignalItem({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div className={styles.signalItem}>
            <div className={styles.signalHeader}>
                <span>{label}</span>
                <span>{value.toFixed(1)}%</span>
            </div>
            <div className={styles.signalBarContainer}>
                <div
                    className={styles.signalBar}
                    style={{ width: `${value}%`, backgroundColor: color }}
                ></div>
            </div>
        </div>
    );
}

function LeaderboardItem({ rank, name, points }: { rank: number, name: string, points: number }) {
    return (
        <div className={styles.leaderItem}>
            <span className={styles.rank}>#{rank}</span>
            <span className={styles.name}>{name}</span>
            <span className={styles.points}>{points} pts</span>
        </div>
    );
}

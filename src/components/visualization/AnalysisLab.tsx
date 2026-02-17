'use client';

import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import styles from './AnalysisLab.module.css';

interface AnalysisLabProps {
    history: any[];
}

const AnalysisLab: React.FC<AnalysisLabProps> = ({ history }) => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <h3>NEURAL ANALYSIS LABORATORY</h3>
                    <p>Longitudinal brain-wave pattern recognition</p>
                </div>
                <div className={styles.actions}>
                    <button className={styles.actionBtn}>EXPORT CSV</button>
                    <button className={styles.actionBtnPrimary}>GENERATE REPORT</button>
                </div>
            </div>

            <div className={styles.chartWrapper}>
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={history}>
                        <defs>
                            <linearGradient id="colorAlpha" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorBeta" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-secondary)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--accent-secondary)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis
                            dataKey="timestamp"
                            hide
                        />
                        <YAxis
                            stroke="var(--text-muted)"
                            fontSize={10}
                            tickLine={false}
                            axisLine={false}
                            domain={[0, 100]}
                        />
                        <Tooltip
                            contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--accent-primary)', borderRadius: '8px', fontSize: '12px' }}
                            itemStyle={{ fontSize: '10px' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="alpha"
                            stroke="var(--accent-primary)"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorAlpha)"
                            name="Alpha Power"
                            isAnimationActive={false}
                        />
                        <Area
                            type="monotone"
                            dataKey="beta"
                            stroke="var(--accent-secondary)"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorBeta)"
                            name="Beta Power"
                            isAnimationActive={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className={styles.insights}>
                <div className={styles.insightCard}>
                    <span className={styles.insightIcon}>✨</span>
                    <div className={styles.insightText}>
                        <strong>Dominant Pattern:</strong> High Alpha detected. Indicates focused relaxation.
                    </div>
                </div>
                <div className={styles.insightCard}>
                    <span className={styles.insightIcon}>🔍</span>
                    <div className={styles.insightText}>
                        <strong>Recommendation:</strong> Continuity in environmental stimulus suggested.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalysisLab;
